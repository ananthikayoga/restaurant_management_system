from src.config import settings


def calculate_bill(subtotal: float) -> tuple[float, float]:
    tax_amount = round(subtotal * settings.gst_rate, 2)
    total_amount = round(subtotal + tax_amount, 2)
    return tax_amount, total_amount
