# 🚀 PANDUAN SETUP — ReminderKu AI (Supabase)

## LANGKAH 1 — Buat Project Supabase

1. Buka https://supabase.com → Login / Buat akun
2. Klik **"New Project"**
3. Isi nama project, password DB, pilih region **Southeast Asia (Singapore)**
4. Tunggu ~2 menit hingga project siap

---

## LANGKAH 2 — Setup Database

1. Di dashboard Supabase, buka **SQL Editor**
2. Klik **"New Query"**
3. Copy-paste isi file `database/supabase_schema.sql`
4. Klik **"Run"** (Ctrl+Enter)
5. Pastikan tidak ada error merah

---

## LANGKAH 3 — Ambil Kredensial API

1. Di dashboard Supabase, buka **Settings → API**
2. Salin:
   - **Project URL** → `SUPABASE_URL`
   - **service_role** key (bukan anon!) → `SUPABASE_SERVICE_ROLE_KEY`

> ⚠️ `service_role` key hanya untuk backend. Jangan pernah taruh di frontend!

---

## LANGKAH 4 — Isi File .env

Edit file `backend/.env`:

```env
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...

PORT=3000
JWT_SECRET=buat_string_acak_panjang_minimal_32_karakter_contoh_ini

GROQ_API_KEY=gsk_...          # Dapatkan di https://console.groq.com
GROQ_MODEL=mixtral-8x7b-32768
```

---

## LANGKAH 5 — Install & Jalankan Backend

```bash
cd backend
npm install
npm run dev
```

Output yang diharapkan:
```
✅ Server berjalan di http://localhost:3000
📦 Database: Supabase
```

---

## LANGKAH 6 — Test

```bash
# Test server
curl http://localhost:3000/api/health

# Test register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"nama":"Test User","email":"test@test.com","password":"password123"}'

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

---

## LANGKAH 7 — Buka Aplikasi

Buka browser → http://localhost:3000

Atau buka `register.html` / `login.html` langsung (file:// juga bisa karena BASE_URL di JS sudah `http://localhost:3000`).

---

## RINGKASAN FILE YANG DIUBAH

| File | Perubahan |
|------|-----------|
| `backend/.env` | Ganti MySQL → Supabase config |
| `backend/package.json` | Hapus `mysql2`, tambah `@supabase/supabase-js` |
| `backend/config/config.js` | Init Supabase client |
| `backend/server.js` | CORS dipindah ke paling atas |
| `backend/controllers/authController.js` | Query Supabase |
| `backend/controllers/taskController.js` | Query Supabase |
| `backend/controllers/aiController.js` | Query Supabase + fix join |
| `backend/controllers/userController.js` | Query Supabase |
| `js/script.js` | Fix regex `validateEmail`, tambah `escapeHtml`, token expired handler |
| `js/auth.js` | Isolated dari script.js, fix loading state |
| `js/task.js` | Fix endpoint `/tasks` (tidak duplikat `/api`), fix `deadline.split` |
| `js/ai.js` | Fix `async viewDetailRecommendation`, fix endpoint `/ai/...` |
| `database/supabase_schema.sql` | Schema baru untuk Supabase |
