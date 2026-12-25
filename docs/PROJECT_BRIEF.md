# Project Brief: Lass & Lad Tutorial Center Management System

## 1. Overview
**Lass & Lad** is a tutorial center serving **Kindergarten to Grade 6** students. The goal of this project is to replace the temporary Google Sheets prototype with a complete, production-ready, everyday Tutorial Center Management System.

## 2. Target Users
- **Super Admin / Admin:** Full operational, financial, scheduling, user management, and audit oversight.
- **Staff / Tutor:** View assigned students and schedules, record attendance, log tutorial sessions, and update student progress.
- **Parent:** Register/log in, view linked children, schedules, attendance, progress, payment history, submit payment proofs, and request session cancellations.

## 3. Core Architecture (Target)
- **Frontend:** Angular + TypeScript + HTML + CSS/SCSS (Responsive UI)
- **Backend:** Laravel + PHP (RESTful API)
- **Database:** PostgreSQL (Normalized relational schema)
- **Deployment:** Free or low-cost cloud hosting (no XAMPP dependency)

## 4. Current Repository State (Phase 1 Intake)
- **Existing Files:** React 18 + TypeScript + Vite + TanStack Query + Zustand prototype (`src/App.tsx`, `src/services/googleSheets.ts`, `src/store/useAppStore.ts`, `src/types/index.ts`, `Dockerfile`, `docker-compose.yml`, `README.md`).
- **Existing Features:** Read-only KPI cards, Google Sheets API v4 sync with Demo Mode fallback, basic search/status filtering for students, schedules, and finance.
- **Gap:** The current prototype is a read-only React/Google Sheets dashboard. It lacks authentication, RBAC, PostgreSQL persistence, Laravel REST API, Angular frontend, attendance tracking, payment proof workflow, tutor compensation, and audit logging.
