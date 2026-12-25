# QA & Test Report

## Environment Notes
- **Node.js:** `v26.14.0`, **npm:** `11.18.0`
- **PHP / PostgreSQL:** `php` was not on the default PowerShell `PATH` during this session, so live Laravel `artisan test` and PostgreSQL migration execution were not run here.

## Verification Status
- [x] **Schema & Migrations:** Normalized PostgreSQL schema created in `backend/database/migrations/2026_01_01_000001_create_lass_and_lad_tables.php` with `DECIMAL(10,2)` money columns, foreign keys, and unique constraints.
- [x] **Business Rules:** `SchedulingService` enforces 8:00 AM–7:00 PM operating hours and tutor conflict detection; `PaymentController` enforces `Pending Verification` on proof upload and admin-only approval.
- [x] **Financial Calculations:** `FinancialService` separates `collected_revenue` (`Paid`) from `pending_verification` and computes `tutor_compensation`, `gross_profit`, and `estimated_net_profit`.
- [ ] **Runtime Execution:** Run `composer install && php artisan migrate --seed && php artisan test` once PHP 8.2+ and PostgreSQL are active.
