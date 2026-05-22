from src.api.endpoints.menu import router as menu_router
from src.api.endpoints.orders import router as orders_router
from src.api.endpoints.analytics import router as analytics_router

__all__ = ["menu_router", "orders_router", "analytics_router"]
