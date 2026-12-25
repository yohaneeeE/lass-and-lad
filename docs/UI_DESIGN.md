# UI/UX Design Specification

## 1. Layout & Navigation
- **Shell:** Responsive sidebar navigation (collapsible on mobile/tablet) + top header with user role badge, notifications, and logout.
- **Role-Based Menus:**
  - **Admin:** Dashboard, Students, Parents, Tutors, Schedules, Attendance, Payments & Verification, Financial Reports, Settings, Audit Logs.
  - **Tutor:** My Dashboard, Assigned Students, My Schedules, Record Attendance, Student Progress.
  - **Parent:** My Dashboard, My Children, Schedules & Cancellations, Attendance, Payments & Proof Upload, Progress.

## 2. Angular Modular Structure (`frontend/src/app/`)
- `core/`: `auth.service.ts`, `auth.guard.ts`, `role.guard.ts`, `auth.interceptor.ts`
- `shared/`: `models/`, `components/` (KPI card, status badge, data table, confirm dialog)
- `features/`: `auth/`, `dashboard/`, `students/`, `tutors/`, `schedules/`, `attendance/`, `payments/`, `finances/`, `settings/`
