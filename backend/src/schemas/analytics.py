from pydantic import BaseModel


class TopSellingItem(BaseModel):
    item_name: str
    total_quantity: int
    revenue: float


class AnalyticsSummary(BaseModel):
    total_orders: int
    daily_revenue: float
    total_revenue: float
    top_selling_items: list[TopSellingItem]
