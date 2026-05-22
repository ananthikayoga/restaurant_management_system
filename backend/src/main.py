from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text

from src.config import settings
from src.database import Base, engine
from src.api.endpoints import menu_router, orders_router, analytics_router


def _ensure_image_url_column():
    inspector = inspect(engine)
    if "menu_items" not in inspector.get_table_names():
        return
    columns = {c["name"] for c in inspector.get_columns("menu_items")}
    if "image_url" not in columns:
        with engine.begin() as conn:
            conn.execute(
                text(
                    "ALTER TABLE menu_items ADD COLUMN image_url VARCHAR(500) NULL"
                )
            )


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    _ensure_image_url_column()
    yield


app = FastAPI(
    title="Restaurant Order Management API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(menu_router, prefix="/api")
app.include_router(orders_router, prefix="/api")
app.include_router(analytics_router, prefix="/api")


@app.get("/")
def root():
    return {"message": "Restaurant Order Management API", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}
