# Dokumentasi Implementasi Story 2

## Ringkasan

Story 2 berfokus pada integrasi fullstack dashboard users management setelah autentikasi berhasil.

## Fitur yang Sudah Selesai

- Routing dashboard setelah login sukses.
- Route guard: dashboard redirect ke login jika belum autentikasi.
- Dashboard layout final: header, sidebar, content, footer.
- Users list menggunakan DataTable (tanstack table wrapper).
- Action users: approve, view detail (modal), delete.
- Search users (nama/email) di section header tabel.
- Tombol aksi mengikuti style final:
  - Approve biru jika belum approved, abu-disabled jika sudah approved.
  - View hijau.
  - Delete merah.
- Pagination button disederhanakan (abu, lebih kecil, icon dan teks sejajar).
- Modal konfirmasi delete sebelum eksekusi hapus.
- Delete super_admin diblokir di frontend dan backend.

## Integrasi Backend API

Endpoint yang sudah dipakai:

- `GET /api/users`
- `GET /api/users/:id`
- `PATCH /api/users/:id/approve`
- `DELETE /api/users/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`

## Aturan Bisnis

- Register: user baru otomatis `approved=false`.
- Login ditolak jika `approved=false`.
- User dengan role `super_admin` tidak dapat dihapus.

## Sinkronisasi Schema

Schema users yang disinkronkan:

- `name`
- `gender`
- `address`
- `phone_number`
- `approved`
- `role` (opsional, untuk guard super_admin)

Catatan kompatibilitas:

- API users list/detail memiliki fallback query jika kolom opsional (contoh `file_url` atau `role`) belum tersedia pada environment tertentu.

## File Kunci yang Terdampak

Frontend:

- `frontend-app/src/components/organisms/DashboardContent/index.tsx`
- `frontend-app/src/components/organisms/DashboardHeader/index.tsx`
- `frontend-app/src/components/molecules/DataTable.tsx`
- `frontend-app/src/components/atoms/Dialog.tsx`
- `frontend-app/src/hooks/useUsers.ts`
- `frontend-app/src/services/users/usersService.ts`
- `frontend-app/src/types/dashboard.ts`

Backend:

- `backend-api/app/api/users/route.ts`
- `backend-api/app/api/users/[id]/route.ts`
- `backend-api/app/api/users/[id]/approve/route.ts`
- `backend-api/app/api/auth/register/route.ts`
- `backend-api/app/api/auth/login/route.ts`

## Validasi

- TypeScript error checks pada file terdampak: lulus.
- Build frontend: lulus.
- Build backend: lulus (sempat intermiten lock `.next/trace` pada beberapa run di Windows, namun build sukses pada run berikutnya).
