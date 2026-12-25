# Lass & Lad Tutorial Center Management System

A modern, live-syncing management dashboard for **Lass & Lad Tutorial Center**, built with the same architecture as the Google Sheets Sales Dashboard: **React, TypeScript, Vite, TanStack Query, Zustand, Google Sheets API v4, and Docker**.

## Features

- **Live KPI Cards:** Total Students, Active Classes, Collected Revenue, and Pending/Overdue balances.
- **Student Enrollment & Information Management:** Searchable table with status filters (`Active`, `Pending`, `Completed`, `Inactive`).
- **Class Scheduling:** View subjects, assigned tutors, days, time slots, rooms, and enrolled counts.
- **Financial Tracking:** Track tuition, registration, and material fees with payment status filters (`Paid`, `Pending`, `Overdue`).
- **60-Second Auto-Refresh:** Powered by TanStack Query with a toggleable 60-second refresh interval and manual sync button.
- **Demo Mode Fallback:** Runs immediately with built-in sample data when Google Sheets API credentials are not configured.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Lucide Icons
- **State & Data Fetching:** Zustand, TanStack Query (`@tanstack/react-query`)
- **Data Source:** Google Sheets API v4
- **Containerization:** Docker & Docker Compose (Nginx)

---

## Google Sheets Setup

1. Create a new Google Spreadsheet with three tabs: `Students`, `Classes`, and `Finance`.
2. Add the following header rows (Row 1) to each tab:
   - **`Students` (`A1:G1`):** `ID | Name | Grade Level | Program | Guardian Name | Contact | Status`
   - **`Classes` (`A1:G1`):** `Class ID | Subject | Tutor | Day | Time Slot | Room | Enrolled Count`
   - **`Finance` (`A1:G1`):** `Invoice ID | Date | Student Name | Description | Amount | Type | Status`
3. Share the spreadsheet as **"Anyone with the link can view"** (or use a restricted API key).
4. Enable the **Google Sheets API** in [Google Cloud Console](https://console.cloud.google.com/) and create an API key.
5. Copy `.env.example` to `.env` and fill in your credentials:

```env
VITE_GOOGLE_SHEETS_API_KEY=your_api_key_here
VITE_GOOGLE_SPREADSHEET_ID=your_spreadsheet_id_here
VITE_STUDENTS_RANGE=Students!A2:G
VITE_CLASSES_RANGE=Classes!A2:G
VITE_FINANCE_RANGE=Finance!A2:G
```

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure .env for live Google Sheets
cp .env.example .env

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Running with Docker

```bash
# Build and start the container
docker compose up --build -d
```

The app will be served at `http://localhost:5173`.
