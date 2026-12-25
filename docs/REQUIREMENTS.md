# Requirements Specification

## 1. Functional Requirements

### 1.1 User Roles & Access Control (RBAC)
- **Super Admin / Admin:** Full access to Dashboard, Students, Parents, Tutors, Scheduling, Attendance, Payments, Payment Verification, Financial Reports, System Settings, User Management, and Audit Logs.
- **Staff / Tutor:** View assigned students & schedules, record attendance, log tutorial sessions, update student progress. Restricted from admin accounts, unrestricted financial reports, and system settings.
- **Parent:** Register/login, view only linked children, schedules, attendance, payment history, student progress, submit payment proof, and request cancellations.

### 1.2 Student & Parent Management
- Grade levels: `Kindergarten`, `Grade 1` through `Grade 6`.
- Student statuses: `Active`, `Inactive`, `Graduated`, `Archived`.
- One parent can have multiple children; every student must have a valid parent/guardian relationship.

### 1.3 Tutor Management
- Track Tutor ID, full name, email, contact, subjects, availability, hourly rate (default **PHP 60/hr**, configurable), employment status, and assigned students.
- Track actual teaching hours for payroll/compensation.

### 1.4 Scheduling System
- Operating hours: **8:00 AM – 7:00 PM**, **Monday – Saturday**.
- Calendar views (Daily, Weekly, Monthly), conflict prevention, tutor availability monitoring.
- Cancellation policy: Parents must request cancellation at least 1 day before the session; late cancellations are flagged for admin review (no automatic penalties).

### 1.5 Attendance Management
- Statuses: `Present`, `Absent`, `Late`, `Excused`, `Cancelled`, `Rescheduled`.
- Linked to scheduled tutorial sessions; tracks actual duration and remarks.
- Reports: Daily, Weekly, Monthly, Individual Student, and Tutor Teaching Hours.

### 1.6 Payment & Financial Management
- Standard tutorial rate: **PHP 150/student/hour** (configurable).
- Accepted methods: `Cash`, `GCash`, `Maya`, `Bank Transfer`, `Other`.
- Statuses: `Unpaid`, `Pending Verification`, `Partially Paid`, `Paid`, `Rejected`, `Refunded`.
- **Rule:** Uploading payment proof sets status to `Pending Verification`; only Admin approval confirms payment and updates balances. Prevent duplicate payment recording.
- Financial Dashboard: Separate actual collected revenue from projected revenue; track tutor compensation, operating expenses (e.g., default monthly rent PHP 3,000), gross profit, and estimated net profit.

## 2. Technical Dependencies & Compatibility
- **Node.js:** `v26.14.0` detected locally (`npm 11.18.0`). Angular CLI compatibility with Node 26 should be verified before scaffolding (Angular 19+ supports Node 20/22; may require `--ignore-engines` or NVM if needed).
- **PHP:** `php` was not found in the default PowerShell `PATH` (user noted PHP 8.2.12). Laravel 11 requires PHP 8.2+.
- **PostgreSQL:** Needs local or Dockerized PostgreSQL instance for Phase 4+.

## 3. Business Rules Requiring Clarification
1. **Session Duration & Billing:** Are tutorial sessions fixed at 1 hour, or can they be 1.5 / 2 hours with prorated PHP 150/hr billing?
2. **Partial Payments:** Should parents be allowed to submit partial payments, and how are partial payments allocated across multiple unpaid sessions?
3. **Late Cancellation:** What specific admin actions should be available when a late cancellation is flagged (e.g., waive fee, mark billable)?
