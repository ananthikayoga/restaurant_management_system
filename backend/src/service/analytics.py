from datetime import date

from sqlalchemy import func
from sqlalchemy.orm import Session

from src.models.order import Order, OrderItem
from src.schemas.analytics import AnalyticsSummary, TopSellingItem


def get_analytics_summary(db: Session) -> AnalyticsSummary:
    total_orders = db.query(func.count(Order.id)).scalar() or 0
    total_revenue = db.query(func.coalesce(func.sum(Order.total_amount), 0.0)).scalar() or 0.0

    today = date.today()
    daily_revenue = (
        db.query(func.coalesce(func.sum(Order.total_amount), 0.0))
        .filter(func.date(Order.created_at) == today)
        .scalar()
        or 0.0
    )

    top_rows = (
        db.query(
            OrderItem.item_name,
            func.sum(OrderItem.quantity).label("qty"),
            func.sum(OrderItem.line_total).label("revenue"),
        )
        .group_by(OrderItem.item_name)
        .order_by(func.sum(OrderItem.quantity).desc())
        .limit(5)
        .all()
    )

    top_selling = [
        TopSellingItem(item_name=r[0], total_quantity=int(r[1]), revenue=float(r[2]))
        for r in top_rows
    ]

    return AnalyticsSummary(
        total_orders=total_orders,
        daily_revenue=float(daily_revenue),
        total_revenue=float(total_revenue),
        top_selling_items=top_selling,
    )
