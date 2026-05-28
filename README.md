## Smart Expense Tracker Web App (MERN)

Full-stack course project: **React (Vite) + Tailwind + Recharts** frontend, **Node.js + Express + MongoDB + Mongoose + JWT** backend.

### Key features
- Auth (Register/Login) with JWT
- Transactions: create, list, filter, edit, delete
- Auto-categorization (keyword rules) if matching categories exist
- Budgets: create/delete, dashboard budget alerts (OK/WARN/OVER)
- Multi-currency: stores original currency + converts to user base currency (static FX stub)
- CSV import (bank-style export) with column mapping
- Receipt OCR **stub** (returns mock extracted lines)
- Dashboard analytics + charts

### Folder structure
```
.
├─ client/   # React UI (Vite) + Tailwind + Recharts
├─ server/   # Express REST API + MongoDB + JWT
├─ docs/     # screenshots, notes (you will add)
└─ README.md
```

### Setup (Windows / Mac)

#### 1) Install dependencies
```bash
npm run install:all
```

#### 2) Configure environment variables
- Copy `server/.env.example` → `server/.env`
- Copy `client/.env.example` → `client/.env`

#### 3) Start MongoDB
- Local MongoDB: ensure MongoDB service is running
- Or use MongoDB Atlas: set `MONGODB_URI` in `server/.env`

#### 4) Seed demo data (optional but recommended)
```bash
npm --prefix server run seed
```
Seeds a demo user: `demo@example.com` / `Password@123`

#### 5) Run backend + frontend together
```bash
npm --prefix server run dev:all
```

### URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`
- Health: `http://localhost:3001/health`

### API endpoints (main)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/me`
- `GET  /api/categories`
- `POST /api/categories`
- `GET  /api/transactions?page=1&size=20&type=EXPENSE&categoryId=...`
- `POST /api/transactions`
- `PATCH /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `GET  /api/budgets`
- `POST /api/budgets`
- `DELETE /api/budgets/:id`
- `GET  /api/dashboard/summary`
- `GET  /api/dashboard/trend?months=6`
- `POST /api/import/csv` (multipart form-data: `file` + mapping fields)
- `POST /api/import/ocr` (multipart form-data: `image`)

### GitHub note
- Never commit `.env`. Use `.env.example` (already included).

