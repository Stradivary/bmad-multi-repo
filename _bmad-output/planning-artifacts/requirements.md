# Product Requirements Document (PRD)

## Project: Auth & User Management Dashboard

### Purpose
Platform digital untuk autentikasi user, approval workflow, dan pengelolaan user melalui dashboard admin.

### Functional Requirements
- User dapat melakukan register dan login
- User baru terdaftar dengan status `approved=false`
- Login ditolak jika status user belum di-approve
- Admin dapat melihat daftar user di dashboard
- Admin dapat mencari user berdasarkan nama/email
- Admin dapat melakukan approve, view detail, dan delete user
- Delete user memerlukan konfirmasi modal
- User dengan role `super_admin` tidak dapat dihapus

### Non-Functional Requirements
- UI responsif dan mudah digunakan
- Validasi data form
- Keamanan data
- Integrasi dengan Supabase PostgreSQL

### Referensi
- project-context.md
