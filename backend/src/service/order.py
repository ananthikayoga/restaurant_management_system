from fastapi import HTTPException
from sqlalchemy.orm import Session

from src.models.menu import MenuItem
from src.models.order import Order, OrderItem
from src.schemas.order import OrderCreate
from src.service.billing import calculate_bill


def create_order(db: Session, payload: OrderCreate) -> Order:
    order = Order(customer_name=payload.customer_name, status="confirmed")
    subtotal = 0.0

    for line in payload.items:
        menu_item = db.query(MenuItem).filter(MenuItem.id == line.menu_item_id).first()
        if not menu_item or not menu_item.is_available:
            raise HTTPException(
                status_code=400,
                detail=f"Menu item {line.menu_item_id} unavailable",
            )
        line_total = round(menu_item.price * line.quantity, 2)
        subtotal += line_total
        order.items.append(
            OrderItem(
                menu_item_id=menu_item.id,
                item_name=menu_item.name,
                quantity=line.quantity,
                unit_price=menu_item.price,
                line_total=line_total,
            )
        )

    order.subtotal = round(subtotal, 2)
    order.tax_amount, order.total_amount = calculate_bill(order.subtotal)
    db.add(order)
    db.commit()
    db.refresh(order)
    return order
