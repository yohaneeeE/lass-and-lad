# REST API Specification

Base URL: `/api/v1`

## Authentication
- `POST /auth/register` — Parent self-registration
- `POST /auth/login` — Login (returns Sanctum token + user role)
- `POST /auth/logout` — Revoke token
- `GET /auth/me` — Current user profile

## Students & Parents
- `GET /students` — List students (Admin: all, Tutor: assigned, Parent: linked children)
- `POST /students` — Create student + parent link (Admin)
- `PUT /students/{id}` — Update student (Admin)
- `GET /parents` — List parents (Admin)

## Tutors
- `GET /tutors` — List tutors & hourly rates (Admin)
- `POST /tutors` — Create tutor (Admin)
- `PUT /tutors/{id}` — Update tutor & rate (Admin)
- `GET /tutors/{id}/compensation` — Teaching hours & payroll computation

## Scheduling & Attendance
- `GET /schedules` — List schedules (filterable by date, tutor, student)
- `POST /schedules` — Create schedule with conflict detection (Admin)
- `POST /sessions/{id}/cancel` — Request cancellation (flags late if < 24h)
- `POST /attendance` — Record attendance & actual duration (Admin/Tutor)

## Payments & Finances
- `GET /payments` — List payments (Admin: all, Parent: own)
- `POST /payments` — Submit payment + proof upload (status: `Pending Verification`)
- `POST /payments/{id}/verify` — Approve or reject payment (Admin only)
- `GET /finances/summary` — Collected vs projected revenue, tutor compensation, expenses, net profit (Admin)
- `GET /settings` & `PUT /settings` — System rates & rent configuration (Admin)
