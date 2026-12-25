# Lass & Lad Tutorial Center Management System

A full-stack, production-ready Tutorial Center Management System for **Lass & Lad** (Kindergarten to Grade 6), built with **Angular**, **Laravel**, and **PostgreSQL**.

---

## Live Deployments
- **Frontend (Vercel):** `https://frontend-ten-sooty-98.vercel.app`
- **Backend API (Render):** `https://lass-and-lad-1.onrender.com` (Health: `/up`, `/api/v1/health`)
- **Database:** Neon PostgreSQL

---

## Core Features
- **Role-Based Access Control (RBAC):** Admin, Tutor, and Parent roles with strict data isolation.
- **Student & Parent Management:** K–6 enrollment, multiple children per parent, statuses (`Active`, `Inactive`, `Graduated`, `Archived`).
- **Tutor Management & Compensation:** Configurable hourly rates (default PHP 60/hr) and teaching-hour tracking.
- **Scheduling & Conflict Prevention:** Operating hours (8:00 AM–7:00 PM, Mon–Sat), tutor conflict detection, and late-cancellation flagging (< 24 hours).
- **Attendance Management:** Linked to tutorial sessions (`Present`, `Absent`, `Late`, `Excused`, `Cancelled`, `Rescheduled`).
- **Payment & Proof Verification:** Standard rate PHP 150/student/hr, proof upload (`Pending Verification`), and admin-only approval (`Paid` / `Rejected`).
- **Financial Dashboard:** Separates collected revenue from pending amounts, and computes tutor compensation, operating expenses, monthly rent (default PHP 3,000), gross profit, and estimated net profit.

---

## 8-Phase Development Workflow

| Phase | Agent | Status | Deliverables |
| :--- | :--- | :--- | :--- |
| **1. Intake** | ATLAS | Completed | [PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md), [REQUIREMENTS.md](docs/REQUIREMENTS.md), [PROGRESS.md](docs/PROGRESS.md) |
| **2. Planning** | NOVA | Completed | [ARCHITECTURE.md](docs/ARCHITECTURE.md), [DATABASE_DESIGN.md](docs/DATABASE_DESIGN.md), [API_SPEC.md](docs/API_SPEC.md), [DEVELOPMENT_PLAN.md](docs/DEVELOPMENT_PLAN.md) |
| **3. Design** | PIXEL | Completed | [UI_DESIGN.md](docs/UI_DESIGN.md) |
| **4. Database** | SCHEMA | Completed | PostgreSQL migrations & `DatabaseSeeder.php` |
| **5. Backend** | FORGE | Completed | Laravel REST API, Sanctum auth, RBAC, `SchedulingService`, `FinancialService` |
| **6. Frontend** | SPARK | Completed | Angular 19 standalone app, auth/role guards, dashboard |
| **7. QA** | SENTINEL | Completed | [TEST_REPORT.md](docs/TEST_REPORT.md) |
| **8. Deployment** | LAUNCH | Completed | [DEPLOYMENT.md](docs/DEPLOYMENT.md), [USER_GUIDE.md](docs/USER_GUIDE.md), Docker & Vercel configs |

---

## Project Structure
```text
lass-and-lad-system/
├── backend/          # Laravel 11 REST API + PostgreSQL migrations & Dockerfile
├── frontend/         # Angular 19 SPA + vercel.json
└── docs/             # Complete 8-phase documentation
```

## Local Setup
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for local and cloud deployment instructions.
