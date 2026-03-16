
# Architecture Design

## Project: BMAD Multi Repo

### Komponen
- frontend-app: ReactJS + TypeScript, Zod, React Hook Form, React Query, TailwindCSS (fitur login dan register)
- backend-api: Next.js + TypeScript, Supabase PostgreSQL (autentikasi user)

### Alur Data
1. User melakukan register atau login di frontend-app
2. Data login/register divalidasi (Zod, React Hook Form)
3. Data dikirim ke backend-api (Next.js)
4. Backend memvalidasi autentikasi user dan menyimpan data ke Supabase PostgreSQL

### Integrasi
- API endpoint backend menerima dan memproses autentikasi user
- Frontend menggunakan React Query untuk komunikasi dengan backend

### Standar BMAD
- Semua komponen dan workflow mengikuti project-context.md

### Referensi
- project-context.md
