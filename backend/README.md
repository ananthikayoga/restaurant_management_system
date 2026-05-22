# Backend (FastAPI + MySQL)

## Structure

```
backend/
├── .env                      # Environment variables
├── requirements.txt
├── seed.py
└── src/
    ├── main.py               # FastAPI app entry
    ├── config.py             # Settings (reads .env)
    ├── database.py           # SQLAlchemy engine & session
    ├── api/
    │   └── endpoints/        # Route handlers (menu, orders, analytics)
    ├── models/               # SQLAlchemy ORM models
    ├── schemas/              # Pydantic request/response models
    └── service/              # Business logic (billing, orders, analytics)
```

## Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
# Edit .env with your MySQL credentials
uvicorn src.main:app --reload --port 8000
python seed.py
```

API docs: http://localhost:8000/docs
