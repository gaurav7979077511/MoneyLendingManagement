# Money Lending Management System (Sahukar Ledger)

A production-ready, role-based lending platform for small lenders to track borrowers, loans, interest accrual, repayments, analytics, and reports with a modern glassmorphism dashboard.

## 1) System architecture

### High-level design
- **Frontend (React + TailwindCSS)**: Responsive fintech dashboard, accessibility controls, immersive-reader mode, glass UI cards, tables, and analytics chart.
- **Backend (Node.js + Express)**: REST APIs for auth, borrowers, loans, payments, reports, dashboard summaries.
- **Database (PostgreSQL + Prisma ORM)**: Normalized entities for lenders, borrowers, loans, payments with indexes.
- **Auth (JWT)**: Token-based stateless authentication and role metadata in token payload.

### Layered backend architecture
- `routes/` → request mapping and route-level middleware.
- `controllers/` → validation and orchestration.
- `services/` → domain logic (interest, overdue detection, risk scoring).
- `config/` → environment and Prisma client.
- `middleware/` → auth and global error handling.
- `utils/` → reusable utility helpers and response wrappers.

## 2) Database schema SQL
- PostgreSQL DDL with PK/FK constraints and indexes is provided at:
  - `docs/database_schema.sql`
- Prisma schema and models are provided at:
  - `backend/prisma/schema.prisma`

## 3) Backend code (Node.js + Express)

### Features implemented
- Register/Login for lender with bcrypt + JWT.
- Borrower create/list/detail APIs.
- Loan create/list/detail APIs with enriched financial metrics.
- Payment create/list APIs with recalculated loan totals.
- Daily/monthly reports.
- Dashboard summary cards API.
- Bonus logic:
  - Automatic interest recalculation.
  - Overdue detection.
  - Risk scoring helper.

### Key files
- App bootstrap: `backend/src/app.js`, `backend/src/server.js`
- Interest function: `backend/src/utils/calculateInterest.js`
- APIs: `backend/src/routes/*.js`
- Controllers: `backend/src/controllers/*.js`
- Domain logic: `backend/src/services/loanMetricsService.js`

## 4) API examples

### Auth
- `POST /auth/register`
```json
{
  "name": "Ramesh Lender",
  "email": "ramesh@example.com",
  "password": "StrongPass123"
}
```

- `POST /auth/login`
```json
{
  "email": "ramesh@example.com",
  "password": "StrongPass123"
}
```

### Borrowers
- `POST /borrowers`
```json
{
  "name": "Suresh Kumar",
  "mobileNumber": "9876543210",
  "address": "Old Bazaar, Ward 5",
  "idProof": "Aadhaar"
}
```

- `GET /borrowers`
- `GET /borrowers/{id}`

### Loans
- `POST /loans`
```json
{
  "borrowerId": "f31a21d8-89ef-4f4e-a2d6-2f8cbf69b3b8",
  "principalAmount": 10000,
  "interestRatePercent": 3,
  "startDate": "2026-01-01",
  "dueDate": "2026-04-01"
}
```

- `GET /loans`
- `GET /loans/{id}`

### Payments
- `POST /payments`
```json
{
  "loanId": "a23dba0d-f7a8-48b5-8ebc-f7de0d7cf1d2",
  "amountPaid": 2500,
  "paymentDate": "2026-01-18"
}
```

- `GET /payments`

### Reports + Dashboard
- `GET /reports/daily`
- `GET /reports/monthly`
- `GET /dashboard/summary`

## 5) Interest calculation logic

`calculateInterest(principal, monthlyRate, startDate, currentDate)`

Formula used:
- Monthly interest = `principal * monthlyRate / 100`
- Daily interest = `monthlyInterest / 30`
- Total interest = `dailyInterest * days`
- Total payable = `principal + totalInterest`

Implemented in `backend/src/utils/calculateInterest.js` and reused by loan/payment services.

## 6) React frontend structure

- `frontend/src/pages/Dashboard.jsx` → main lender dashboard.
- `frontend/src/components/` → summary card, loan table, analytics chart, accessibility toolbar.
- `frontend/src/context/AccessibilityContext.jsx` → immersive reader state.
- `frontend/src/services/api.js` → axios client + JWT injector.
- `frontend/src/styles/index.css` → Tailwind imports + glass utility classes.

## 7) Tailwind UI components

Glass utility class:
- `backdrop-blur-lg`
- `bg-white/60`
- `border border-white/30`
- `shadow-lg`
- `rounded-glass` (`14px`)

Applied to:
- Dashboard summary cards.
- Accessibility panel.
- Loan table panel.
- Analytics panel.

## 8) Glassmorphism design components

The frontend uses:
- White-first fintech palette (`#FFFFFF`, `#F9FAFB` backgrounds).
- Blue/green/indigo accents for KPIs.
- Layered gradient background and translucent glass cards.
- Soft shadows and rounded card system.

## 9) Accessibility / immersive reader implementation

Implemented with toggles for:
- Immersive reading mode.
- Adjustable font size.
- Adjustable line spacing.
- High contrast mode.
- Focus mode (narrow reading width).
- Dyslexia-friendly font switch.
- ARIA labels on accessibility and data sections for screen readers.

## 10) Deployment instructions

### Local development
1. Backend setup:
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

2. Frontend setup:
```bash
cd frontend
npm install
npm run dev
```

### Production deploy (recommended)
- Deploy backend on Render/Fly/EC2 with environment vars (`DATABASE_URL`, `JWT_SECRET`).
- Use managed PostgreSQL (Neon, Supabase, RDS).
- Build frontend with `npm run build` and deploy static output to Vercel/Netlify/S3+CloudFront.
- Configure CORS in backend for frontend domain.
- Add HTTPS termination and rotate JWT secret periodically.

### Export formats (PDF/CSV/Excel)
Suggested implementation approach:
- CSV: `json2csv`.
- Excel: `exceljs`.
- PDF: `pdfkit` or `puppeteer` generated statements.

---

## Folder structure

```text
MoneyLendingManagement/
├─ backend/
│  ├─ prisma/schema.prisma
│  └─ src/
│     ├─ config/
│     ├─ controllers/
│     ├─ middleware/
│     ├─ routes/
│     ├─ services/
│     ├─ utils/
│     ├─ app.js
│     └─ server.js
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ context/
│  │  ├─ pages/
│  │  ├─ services/
│  │  └─ styles/
│  └─ index.html
└─ docs/database_schema.sql
```
