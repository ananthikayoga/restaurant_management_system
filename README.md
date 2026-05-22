# Restaurant Order Management System

Full-stack restaurant management app with **FastAPI + MySQL** backend and **React** frontend in separate folders.

## Project Structure

```
returent_management/
├── backend/                 # FastAPI + SQLAlchemy + MySQL
│   ├── .env                 # DB URL, GST, CORS
│   ├── seed.py
│   └── src/
│       ├── main.py
│       ├── api/endpoints/   # menu, orders, analytics routes
│       ├── models/          # SQLAlchemy models
│       ├── schemas/         # Pydantic DTOs
│       └── service/         # Billing, orders, analytics logic
├── frontend/                # Next.js + React UI
│   ├── app/                 # App Router (layout, page)
│   ├── components/          # Menu, Order, History, Analytics
│   └── lib/api.js           # API client
└── README.md
```

## Features Implemented

| Feature | Status |
|---------|--------|
| Menu CRUD (categories, pricing) | Done |
| Multi-item orders with quantities | Done |
| Auto billing + 18% GST | Done |
| Order history in MySQL | Done |
| Admin analytics (revenue, top items) | Done |
| REST APIs (GET/POST) | Done |
| React web UI | Done |

---

## Development Plan (Week 2 Roadmap)

### Phase 1 — Foundation (Day 1–2)
- [x] Split `backend/` and `frontend/` folders
- [x] MySQL schema: `menu_items`, `orders`, `order_items`
- [x] FastAPI routers + OpenAPI docs at `/docs`
- [x] React tabs: Menu, New Order, Orders, Analytics

### Phase 2 — Core Business Logic (Day 3–4)
- [x] Order placement with line totals
- [x] GST calculation in `services/billing.py`
- [x] Invoice display after order
- [ ] Optional: PDF invoice export
- [ ] Optional: Order status workflow (pending → served → paid)

### Phase 3 — Admin & Polish (Day 5)
- [x] Analytics summary endpoint
- [ ] Edit menu items (PUT) in UI
- [ ] Category filter on menu page
- [ ] Form validation messages

### Phase 4 — Submission (Day 6–7)
- [ ] GitHub repo + README (this file)
- [ ] Deploy backend + frontend
- [ ] Record 3–5 min demo video (menu → order → bill → analytics)
- [ ] Add deployment URL to README

---

## Quick Start (Local)

### 1. MySQL

```sql
CREATE DATABASE restaurant_db;
```

### 2. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
# Edit backend/.env with your MySQL credentials
uvicorn src.main:app --reload --port 8000
python seed.py
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

- API: http://localhost:8000/docs  
- UI: http://localhost:3000  

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu` | List menu |
| POST | `/api/menu` | Add item |
| PUT | `/api/menu/{id}` | Update item |
| DELETE | `/api/menu/{id}` | Remove item |
| GET | `/api/orders` | Order history |
| GET | `/api/orders/{id}` | Single order |
| POST | `/api/orders` | Place order (auto bill) |
| GET | `/api/analytics/summary` | Sales dashboard data |

**Place order body example:**

```json
{
  "customer_name": "Rahul",
  "items": [
    { "menu_item_id": 1, "quantity": 2 },
    { "menu_item_id": 3, "quantity": 1 }
  ]
}
```

---

# Complete Deployment Guide

Deploy **backend** and **frontend** separately. Use a managed MySQL database (not SQLite) for production.

Recommended hosts:
- **Backend:** Railway or Render
- **Frontend:** Vercel (best for Next.js) or Railway
- **Database:** Railway MySQL, PlanetScale, or Aiven free tier

---

## Step 0 — Prepare Repository

```bash
git init
git add .
git commit -m "Restaurant order management system"
git remote add origin https://github.com/YOUR_USERNAME/restaurant-management.git
git push -u origin main
```

---

## Option A — Deploy on Railway

### A1. Database (MySQL)

1. Go to [railway.app](https://railway.app) → New Project → **Add MySQL**.
2. Open MySQL service → **Variables** → copy `MYSQL_URL` or build:
   `mysql+pymysql://USER:PASS@HOST:PORT/railway`

### A2. Backend API

1. **New Service** → Deploy from GitHub repo.
2. Set **Root Directory:** `backend`
3. **Start Command:**
   ```bash
   uvicorn src.main:app --host 0.0.0.0 --port $PORT
   ```
4. **Variables:**
   | Key | Value |
   |-----|-------|
   | `DATABASE_URL` | Your MySQL URL (use `mysql+pymysql://` prefix) |
   | `GST_RATE` | `0.18` |
   | `CORS_ORIGINS` | `https://your-frontend.up.railway.app` (update after frontend deploy) |
5. Deploy → copy public URL, e.g. `https://restaurant-api-production.up.railway.app`
6. Test: `https://YOUR-API/health` and `https://YOUR-API/docs`
7. Run seed once (Railway shell or local against prod DB):
   ```bash
   python seed.py
   ```

### A3. Frontend (Next.js)

**Recommended: Vercel**
1. Import repo → root directory `frontend`
2. Env: `NEXT_PUBLIC_API_URL=https://YOUR-API-URL`
3. Deploy → copy Vercel URL into backend `CORS_ORIGINS`

**Or Railway:** root `frontend`, build `npm install && npm run build`, start `npm start`

---

## Option B — Deploy on Render

### B1. MySQL Database

Use [Render PostgreSQL](https://render.com) is common, but you need **MySQL**:
- Use **external** MySQL: [Aiven](https://aiven.io), [PlanetScale](https://planetscale.com), or Railway MySQL only for DB.
- Copy connection string → convert to SQLAlchemy format:
  `mysql+pymysql://user:password@host:3306/dbname`

### B2. Backend Web Service

1. [dashboard.render.com](https://dashboard.render.com) → **New +** → **Web Service**
2. Connect GitHub repo
3. Settings:
   - **Root Directory:** `backend`
   - **Runtime:** Python 3
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn src.main:app --host 0.0.0.0 --port $PORT`
4. Environment variables (same as Railway table above)
5. Deploy → note URL: `https://restaurant-api.onrender.com`

### B3. Frontend (Next.js on Render)

1. **New +** → **Web Service** (not Static Site — Next.js needs Node)
2. Root: `frontend`
3. **Build:** `npm install && npm run build`
4. **Start:** `npm start`
5. Env: `NEXT_PUBLIC_API_URL=https://restaurant-api.onrender.com`
6. Update backend `CORS_ORIGINS` with frontend URL → redeploy API.

**Easier:** use [Vercel](https://vercel.com) for the Next.js app instead.

---

## Option C — Deploy on PythonAnywhere

PythonAnywhere works well for **backend only**; host React on Render/Vercel.

### C1. Upload Code

1. Sign up at [pythonanywhere.com](https://www.pythonanywhere.com)
2. **Files** → upload or `git clone` your repo
3. Create virtualenv:
   ```bash
   mkvirtualenv --python=/usr/bin/python3.10 restaurant-env
   cd ~/returent_management/backend
   pip install -r requirements.txt
   ```

### C2. MySQL on PythonAnywhere

1. **Databases** tab → create MySQL password and database name
2. `DATABASE_URL` example:
   `mysql+pymysql://YOURUSERNAME:PASSWORD@YOURUSERNAME.mysql.pythonanywhere-services.com/YOURUSERNAME$restaurant_db`

### C3. WSGI Configuration

1. **Web** → Add new web app → Manual configuration → Python 3.10
2. Edit WSGI file to mount FastAPI:

```python
import sys
import os

path = "/home/YOURUSERNAME/returent_management/backend"
if path not in sys.path:
    sys.path.append(path)

os.environ["DATABASE_URL"] = "mysql+pymysql://..."
os.environ["GST_RATE"] = "0.18"
os.environ["CORS_ORIGINS"] = "https://your-frontend.onrender.com"

from src.main import app as application  # noqa: E402
```

3. **Web** → Virtualenv: `restaurant-env`
4. **Reload** web app
5. API URL: `https://YOURUSERNAME.pythonanywhere.com`

### C4. Frontend

Deploy `frontend/` to Vercel with `NEXT_PUBLIC_API_URL=https://YOURUSERNAME.pythonanywhere.com`.

---

## Post-Deploy Checklist

| Step | Action |
|------|--------|
| 1 | `GET /health` returns `{"status":"ok"}` |
| 2 | Open `/docs` and test POST `/api/menu`, POST `/api/orders` |
| 3 | Run `seed.py` against production DB once |
| 4 | Frontend loads menu without CORS errors |
| 5 | Place test order → invoice shows subtotal, tax, total |
| 6 | Analytics tab shows revenue after orders |
| 7 | Add live URLs to README and submission |

---

## Environment Variables Summary

### Backend (`backend/.env` — at backend root)

| Variable | Example |
|----------|---------|
| `DATABASE_URL` | `mysql+pymysql://user:pass@host:3306/restaurant_db` |
| `GST_RATE` | `0.18` |
| `CORS_ORIGINS` | `http://localhost:3000,https://your-app.vercel.app` |

### Frontend (`frontend/.env.local`)

| Variable | Example |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | Empty (local proxy) or `http://localhost:8000` / production API URL |

---

## Submission Checklist

- [ ] GitHub repository with `backend/` and `frontend/`
- [ ] README with setup + API docs + deployment links
- [ ] Demo video: menu management → place order → bill → analytics
- [ ] Deployment link (optional but recommended)

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Python, FastAPI, SQLAlchemy |
| Database | MySQL |
| Frontend | React, Next.js |
| API | REST (JSON) |

---

Good luck with Week 2 — you've got a solid base to extend and deploy.
