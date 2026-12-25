# Deployment Guide

## 1. Backend (Laravel + PostgreSQL)
1. Ensure **PHP 8.2+**, **Composer**, and **PostgreSQL 15+** are installed.
2. Navigate to `backend/`:
   ```bash
   composer install
   cp .env.example .env
   php artisan key:generate
   ```
3. Configure `DB_HOST`, `DB_PORT=5432`, `DB_DATABASE=lass_and_lad`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`.
4. Run migrations and seeders:
   ```bash
   php artisan migrate --seed
   php artisan storage:link
   php artisan serve
   ```

## 2. Frontend (Angular)
1. Navigate to `frontend/`:
   ```bash
   npm install
   npm start
   ```
2. For production build:
   ```bash
   npm run build
   ```
   Serve `frontend/dist/` via Nginx, Vercel, or Netlify, pointing API requests to your Laravel backend URL.
