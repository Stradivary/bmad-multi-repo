# Story List for Dev Agent

## Project: Auth & User Management Dashboard


### Story 1: Implement Login & Register (Frontend)
- User dapat melakukan register dan login
- Validasi form dengan Zod, React Hook Form
- Submit data ke backend-api untuk autentikasi
- Register payload mengikuti schema user terbaru (`name`, `gender`, `address`, `phoneNumber`, `email`, `password`)

### Story 2: Implement Dashboard Users Management (Frontend)
- User login sukses diarahkan ke dashboard
- Dashboard memiliki header, sidebar, content, footer
- Users list menampilkan table + search
- Action per row: approve, view detail (modal), delete (dengan konfirmasi)

### Story 3: Backend API Endpoint (Backend)
- Endpoint auth register/login terintegrasi dengan Supabase
- Endpoint users list/detail/approve/delete tersedia
- Login menolak user `approved=false`

### Story 4: Role-based Deletion Guard
- User role `super_admin` tidak dapat dihapus
- Guard diterapkan di frontend (disable tombol delete)
- Guard diterapkan di backend (response 403)

### Referensi
- project-context.md
- requirements.md
- architecture.md
