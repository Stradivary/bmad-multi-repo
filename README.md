# BMAD Multi Repo

Repository ini adalah **BMAD multi-repo dengan satu `.git` root tunggal**: semua folder (`frontend-app`, `backend-api`, `_bmad`, `_bmad-output`) berada dalam satu repository Git yang sama.

Disebut "multi-repo" karena mengikuti pola BMAD yang memisahkan concern berdasarkan folder (frontend, backend, config, output) dalam satu workspace terpusat, bukan karena setiap folder punya `.git`-nya sendiri.

> **Mengapa tidak menggunakan Git Submodule?**
> Meskipun Git submodule terlihat cocok untuk memisahkan frontend dan backend, pendekatan ini **kurang ideal untuk proyek BMAD multi-repo** karena:
> - **Context sharing**: agent BMAD butuh akses baca ke semua folder (`_bmad`, `_bmad-output`, source code) secara bersamaan. Submodule mempersulit resolusi path lintas repo.
> - **Artifact sinkronisasi**: `_bmad-output/project-context.md` dan planning artifacts sering diperbarui bersamaan dengan perubahan kode. Dengan submodule, commit harus dilakukan di dua tempat terpisah yang rawan desync.
> - **Overhead koordinasi**: setiap perubahan kecil di frontend atau backend membutuhkan update pointer submodule di repo induk, memperlambat iterasi cepat yang menjadi inti workflow BMAD.
> - **Onboarding lebih rumit**: developer harus ingat `git submodule update --init --recursive` setiap kali clone, yang sering terlewat dan menyebabkan folder kosong.
>
> **Kesimpulan**: satu `.git` root lebih praktis untuk kolaborasi agent + developer dalam siklus pengembangan BMAD yang cepat dan iteratif.

Repo ini berisi implementasi **Auth & User Management Dashboard** dengan dua aplikasi utama:

- `frontend-app`: aplikasi web React (UI login/register + dashboard users management)
- `backend-api`: API Next.js (auth, users list/detail/approve/delete, integrasi Supabase)

## Gambaran Umum

Fitur utama yang sudah tersedia:

- Register dan login user
- User baru otomatis `approved=false`
- Login ditolak jika user belum di-approve
- Dashboard users list (search, approve, view detail modal, delete)
- Konfirmasi modal sebelum delete
- Proteksi `super_admin` tidak bisa dihapus (frontend + backend)

## Struktur Folder

- `frontend-app/` — React + TypeScript + React Query + React Hook Form + Zod + Tailwind
- `backend-api/` — Next.js App Router + TypeScript + Supabase + JWT cookie auth
- `_bmad/` — konfigurasi framework BMAD
- `_bmad-output/` — output artifact planning & implementation
- `docs/` — dokumentasi tambahan

## Set up Project Context (`_bmad-output`)

Bagian ini menjelaskan cara menyiapkan konteks proyek agar agent BMAD membaca sumber kebenaran yang sama sebelum implementasi.

### Lokasi dan Fungsi

- `_bmad-output/project-context.md` adalah ringkasan konteks proyek terkini.
- `_bmad-output/planning-artifacts/` berisi dokumen perencanaan (mis. requirements, architecture, stories).
- `_bmad-output/implementation-artifacts/` berisi artifact hasil implementasi per story/fitur.

### Cara Setup

1. Clone repo (satu perintah, semua folder langsung tersedia karena satu `.git` root):

```bash
git clone https://github.com/Stradivary/bmad-multi-repo.git
cd bmad-multi-repo
```

2. Lengkapi dokumen perencanaan di `_bmad-output/planning-artifacts/` sesuai kondisi proyek terbaru.
3. Generate/refresh `project-context.md` berdasarkan planning artifacts agar agent punya konteks tunggal yang konsisten.
4. Commit perubahan context + artifacts bersamaan dengan perubahan kode saat ada update requirement/arsitektur supaya semuanya tetap sinkron dalam satu commit.

### Cara Kerja Project Context

- `project-context.md` berfungsi sebagai **single context entry point** untuk agent sebelum membaca detail artifact lainnya.
- Saat implementasi story, agent akan memakai context ini untuk memahami batasan teknis, scope fitur, dan prioritas.
- Jika planning artifacts berubah tetapi `project-context.md` belum diperbarui, hasil implementasi bisa tidak sinkron dengan rencana terbaru.
- Praktik yang disarankan: update planning artifacts -> refresh `project-context.md` -> baru lanjut eksekusi story/implementasi.

## Prasyarat

- Node.js 18+ (disarankan 20+)
- npm 9+
- Project Supabase (database users)

## Konfigurasi Environment

### 1) Backend API

Buat file `backend-api/.env.local`:

```env
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
JWT_SECRET_KEY=your-strong-secret
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3100
```

### 2) Frontend App

Buat file `frontend-app/.env`:

```env
REACT_APP_API_URL=http://localhost:3100
REACT_APP_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
REACT_APP_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Instalasi

Jalankan per folder aplikasi:

```bash
cd backend-api
npm install

cd ../frontend-app
npm install
```

## Menjalankan Secara Lokal

Gunakan **2 terminal**.

### Terminal 1: Backend

```bash
cd backend-api
npm run dev
```

Backend berjalan di: `http://localhost:3100`

### Terminal 2: Frontend

```bash
cd frontend-app
npm start
```

Frontend berjalan di: `http://localhost:3000`

## Build Production

### Backend

```bash
cd backend-api
npm run build
npm run dev / npm run start
```

### Frontend

```bash
cd frontend-app
npm run build
```

## Endpoint API Utama

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users`
- `GET /api/users/:id`
- `PATCH /api/users/:id/approve`
- `DELETE /api/users/:id`

## Catatan

- CORS backend sudah mendukung `http://localhost:3000` dan `http://localhost:3100` secara default.
- Jika `npm start` frontend gagal, cek ulang file `.env` dan pastikan backend aktif di port `3100`.
- Pada Windows, kadang build Next.js bisa mengalami lock file `.next/trace`; jalankan ulang build jika terjadi intermiten.
