# System Architecture

## 1. High-Level Architecture
- **Frontend:** Angular SPA (`frontend/`) communicating over HTTPS/JSON with the Laravel REST API.
- **Backend:** Laravel 11 REST API (`backend/`) using Sanctum token authentication, role-based middleware, FormRequest validation, and Service classes for business logic.
- **Database:** PostgreSQL 16 (`lass_and_lad` database) with normalized tables, foreign keys, indexes, and decimal(10,2) money columns.
- **File Storage:** Local/S3-compatible disk (`storage/app/public/payment_proofs`) for uploaded payment receipts.

## 2. Security & RBAC
- **Authentication:** Laravel Sanctum bearer tokens.
- **Roles:** `admin`, `tutor`, `parent`.
- **Data Isolation:** Parents can only query/mutate records linked to their `parent_id`; Tutors can only access assigned students and schedules.
- **Audit Logging:** Sensitive actions (payment approval/rejection, rate changes, cancellations) are recorded in `audit_logs`.
