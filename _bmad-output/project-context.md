# Project Context

## System Context (Ringkasan)

Project: BMAD Multi Repo
Tujuan: Platform digital dengan fitur utama login dan register. Data tersimpan terpusat dan dapat diakses tim.
Komponen:
- frontend-app: ReactJS + TypeScript, Zod, React Hook Form, React Query, TailwindCSS. Fitur utama: login dan register.
- backend-api: Next.js + TypeScript, Supabase PostgreSQL. Endpoint untuk autentikasi (login/register).

## Technology Stack & Versions
- Node.js 20.x
- TypeScript 5.x
- React 18.x (frontend-app)
- Next.js 14.x (backend-api)
- Supabase PostgreSQL
- React Hook Form, React Query, Zod, TailwindCSS

## Critical Implementation Rules
- Strict TypeScript mode, no `any` tanpa persetujuan
- Validasi form dengan Zod, pengelolaan form dengan React Hook Form
- Data fetching menggunakan React Query
- Styling dengan TailwindCSS
- Backend Next.js terhubung ke Supabase PostgreSQL
- Semua endpoint backend harus memvalidasi autentikasi user (login/register)
- Semua komponen dan API mengikuti standar BMAD v6
- Dokumentasi, testing, dan pengelolaan submodules wajib sesuai best practice BMAD

## Multi-Repo & Submodules
- frontend-app dan backend-api sebagai submodules
- Semua workflow BMAD mengacu pada file ini

## Referensi
- https://docs.bmad-method.org/explanation/project-context/
