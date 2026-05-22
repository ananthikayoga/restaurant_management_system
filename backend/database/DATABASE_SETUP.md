# MySQL Database Setup Guide

## What you see in Workbench

| Tab | Use for this project? |
|-----|------------------------|
| **MySQL Model** (EER diagram) | Optional design only — **not required** |
| **MySQL Connections** → open connection → **SQL editor** | **Yes — run scripts here** |

You do **not** need to build tables in the Model tab. Run `init.sql` on a real MySQL Server connection.

---

## Step 1 — Install & start MySQL

1. Install [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) or XAMPP/WAMP (includes MySQL).
2. During install, set a **root password** (remember it).
3. MySQL should run on **port 3306** (default).

---

## Step 2 — Connect in MySQL Workbench

1. Open **MySQL Workbench**.
2. Under **MySQL Connections**, click your local connection (e.g. `Local instance MySQL80`).
3. Enter **root** + your password → **OK**.
4. You should see a query tab (SQL editor).

---

## Step 3 — Create database & tables

1. **File → Open SQL Script** → choose:
   `backend/database/init.sql`
2. Click the **lightning bolt** (Execute) or press `Ctrl+Shift+Enter`.
3. Check **Output** panel: should say queries succeeded.
4. In the left **Schemas** panel, click **refresh** — you should see **`restaurant_db`** with tables:
   - `menu_items`
   - `orders`
   - `order_items`

### Or paste this quick version

```sql
CREATE DATABASE IF NOT EXISTS restaurant_db;
USE restaurant_db;
-- then run the rest of init.sql
```

---

## Step 4 — Connect backend (`.env`)

Edit `backend/.env`:

```env
DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/restaurant_db
GST_RATE=0.18
CORS_ORIGINS=http://localhost:3000
```

Replace:

| Part | Your value |
|------|------------|
| `root` | MySQL username (often `root`) |
| `YOUR_PASSWORD` | Password from MySQL install |
| `localhost` | `127.0.0.1` if localhost fails |
| `3306` | Port (change if different) |
| `restaurant_db` | Database name (must match SQL script) |

**Example:**

```env
DATABASE_URL=mysql+pymysql://root:Admin@123@localhost:3306/restaurant_db
```

If the password has special characters (`@`, `#`, `%`), URL-encode them or use a simpler password for local dev.

---

## Step 5 — Install Python deps & test

From project folder:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8000
```

Open: http://localhost:8000/docs

- **GET** `/api/menu` — should return menu items (5 if you ran `init.sql` with sample data).

Optional seed (if you skipped sample INSERT in SQL):

```powershell
python seed.py
```

---

## Step 6 — Start frontend

```powershell
cd frontend
npm install
npm run dev
```

Open: http://localhost:3000

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `Can't connect to MySQL server` | Start MySQL service (Services → MySQL80 → Start) |
| `Access denied for user 'root'` | Wrong password in `.env` |
| `Unknown database 'restaurant_db'` | Run `init.sql` first |
| `No module named 'pymysql'` | `pip install -r requirements.txt` in venv |
| Tables empty | Run `init.sql` INSERT section or `python seed.py` |

---

## Auto-create tables (alternative)

If you only create the **empty database**:

```sql
CREATE DATABASE IF NOT EXISTS restaurant_db;
```

Then start the API once — FastAPI runs `create_all()` and creates tables automatically. You still need `seed.py` or SQL INSERT for sample menu data.
