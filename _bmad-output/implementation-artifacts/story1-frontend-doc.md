# Dokumentasi Implementasi Story 1

## Scope

Story 1 mencakup fondasi autentikasi frontend yang kemudian menjadi basis integrasi dashboard dan users management.

## Komponen Utama

- `frontend-app/src/pages/auth/LoginPage.tsx`
- `frontend-app/src/pages/auth/RegisterPage.tsx`
- `frontend-app/src/components/organisms/LoginForm/index.tsx`
- `frontend-app/src/components/organisms/RegisterForm/index.tsx`
- `frontend-app/src/schemas/auth/login.schema.ts`
- `frontend-app/src/schemas/auth/register.schema.ts`
- `frontend-app/src/services/auth/authService.ts`

## Detail Implementasi

- Form login/register menggunakan React Hook Form + Zod.
- Register mengirim payload schema final (`name`, `gender`, `address`, `phoneNumber`, `email`, `password`).
- Error API dipropagasikan ke UI untuk menampilkan pesan backend.
- Setelah register sukses, user diarahkan ke login.
- Setelah login sukses, user diarahkan ke dashboard.

## Aturan Bisnis yang Terkait Auth

- User baru default `approved=false` dari backend.
- Login untuk user belum approved ditolak dengan pesan yang sesuai.

## Catatan Lanjutan

Story 1 sudah terintegrasi dengan implementasi Story 2 (dashboard users) karena alur auth menjadi gerbang akses dashboard.

## Referensi

- `../project-context.md`
- `../planning-artifacts/stories.md`
- `story2-fullstack-dashboard-users.md`

