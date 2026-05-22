from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from src.database import get_db
from src.schemas.analytics import AnalyticsSummary
from src.service.analytics import get_analytics_summary

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/summary", response_model=AnalyticsSummary)
def sales_summary(db: Session = Depends(get_db)):
    return get_analytics_summary(db)
