# ReminderKu AI - Aplikasi Manajemen Tugas Berbasis AI

![ReminderKu AI](https://img.shields.io/badge/ReminderKu-AI-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📱 Tentang Aplikasi

**ReminderKu AI** adalah aplikasi web manajemen tugas cerdas yang dirancang khusus untuk mahasiswa. Dengan dukungan teknologi AI (Groq), aplikasi ini membantu Anda:

- 📋 Mengelola tugas kuliah dengan efisien
- 🤖 Membuat jadwal pengerjaan otomatis menggunakan AI
- 📊 Melacak progress dan statistik tugas
- 💡 Mendapatkan rekomendasi produktivitas dari AI
- ⏰ Menentukan prioritas berdasarkan deadline

## 🚀 Fitur Utama

### 1. Autentikasi Pengguna
- Registrasi pengguna baru dengan validasi email
- Login dengan email dan password yang aman
- Token-based authentication (JWT)
- Session management

### 2. Manajemen Tugas
- Tambah tugas dengan detail lengkap
- Edit tugas yang sudah dibuat
- Tandai tugas sebagai selesai
- Hapus tugas
- Melihat daftar tugas aktif dan selesai

### 3. AI Recommendations
- Generate jadwal pengerjaan otomatis dari AI
- Dapatkan tips produktivitas
- Estimasi waktu belajar per hari
- Penilaian prioritas tugas

### 4. Dashboard Analytics
- Total tugas
- Tugas yang selesai
- Tugas yang belum selesai
- Deadline terdekat
- Statistik sederhana

### 5. Riwayat AI
- Lihat semua rekomendasi AI sebelumnya
- Hapus riwayat yang tidak diperlukan
- Cari dan filter riwayat

### 6. Profil Pengguna
- Lihat informasi profil
- Update nama dan email
- Lihat statistik personal
- Logout

## 💻 Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript Vanilla (ES6+)
- Responsive Design (Mobile-First)

### Backend
- Node.js
- Express.js
- RESTful API

### Database
- MySQL

### AI Integration
- Groq API

## 📁 Struktur Project

```
ReminderKuAI/
├── index.html              # Landing page
├── login.html              # Halaman login
├── register.html           # Halaman registrasi
├── dashboard.html          # Dashboard utama
├── tambah-tugas.html       # Form tambah tugas
├── detail-tugas.html       # Detail tugas
├── riwayat-ai.html         # Riwayat rekomendasi AI
├── css/
│   ├── style.css          # Styling global
│   └── dashboard.css      # Styling dashboard
├── js/
│   ├── script.js          # Utility dan global functions
│   ├── auth.js            # Authentication logic
│   ├── task.js            # Task management logic
│   └── ai.js              # AI recommendations logic
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   ├── .env               # Environment variables
│   ├── config/
│   │   ├── config.js      # Configuration
│   │   └── middleware.js  # JWT middleware
│   ├── routes/
│   │   ├── auth.js        # Auth routes
│   │   ├── tasks.js       # Task routes
│   │   ├── ai.js          # AI routes
│   │   └── users.js       # User routes
│   └── controllers/
│       ├── authController.js
│       ├── taskController.js
│       ├── aiController.js
│       └── userController.js
├── database/
│   └── reminderku.sql     # Database schema
└── docs/
    ├── README.md          # File ini
    ├── DOKUMENTASI.md     # Dokumentasi teknis
    └── WATERFALL.md       # Metodologi Waterfall
```

## 🛠️ Instalasi & Setup

### Prerequisites
- Node.js v14+ 
- MySQL Server
- npm atau yarn

### 1. Setup Database

```bash
# Buka MySQL console
mysql -u root -p

# Import database
source database/reminderku.sql

# Atau buat database manual
CREATE DATABASE reminderku_ai;
```

### 2. Setup Backend

```bash
# Navigate ke backend
cd backend

# Install dependencies
npm install

# Buat file .env
cp .env.example .env

# Edit .env dengan konfigurasi Anda
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=reminderku_ai
# GROQ_API_KEY=your_groq_api_key_here

# Start backend server
npm start

# Atau gunakan nodemon untuk development
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 3. Buka Frontend

```bash
# Buka browser dan akses
http://localhost:3000

# Atau buka file index.html langsung dengan live server
```

## 📖 Panduan Penggunaan

### Registrasi
1. Klik "Daftar" pada halaman utama
2. Isi form dengan:
   - Nama lengkap
   - Email valid
   - Password (minimal 8 karakter)
   - Konfirmasi password
3. Klik "Daftar"

### Login
1. Klik "Login"
2. Masukkan email dan password
3. Klik "Masuk"

### Tambah Tugas
1. Di dashboard, klik "+ Tambah Tugas"
2. Isi form:
   - Nama tugas
   - Mata kuliah
   - Deskripsi (opsional)
   - Deadline
   - Tingkat kesulitan
3. Klik "Simpan Tugas"

### Generate Jadwal AI
1. Buka detail tugas
2. Klik "🤖 Generate Jadwal AI"
3. Tunggu AI memproses dan lihat hasilnya

### Lihat Riwayat AI
1. Klik "Riwayat AI" di sidebar
2. Klik salah satu riwayat untuk melihat detail
3. Bisa hapus riwayat yang tidak diperlukan

## 🔐 Keamanan

- Password di-hash menggunakan bcryptjs
- JWT token untuk session management
- CORS enabled untuk cross-origin requests
- Input validation di frontend dan backend
- SQL injection prevention dengan prepared statements

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
```

### Tasks
```
GET    /api/tasks
GET    /api/tasks/:id
POST   /api/tasks
PUT    /api/tasks/:id
PUT    /api/tasks/:id/complete
DELETE /api/tasks/:id
```

### AI Recommendations
```
GET    /api/ai/recommendations
GET    /api/ai/recommendations/:id
POST   /api/ai/recommend
DELETE /api/ai/recommendations/:id
```

### Users
```
GET    /api/users/profile
PUT    /api/users/profile
```

## 🐛 Troubleshooting

### Backend tidak bisa connect ke database
- Pastikan MySQL server running
- Check DB_HOST, DB_USER, DB_PASSWORD di .env
- Pastikan database sudah dibuat

### Frontend tidak bisa hit API
- Pastikan backend server running di port 3000
- Check CORS configuration di server.js
- Buka browser console untuk melihat error

### Groq API tidak berfungsi
- Check GROQ_API_KEY di .env
- Pastikan API key valid
- System akan menggunakan mock response jika API down

## 📝 Validasi Data

### Register/Login
- Email harus valid dan unik
- Password minimal 8 karakter
- Semua field wajib diisi

### Tambah Tugas
- Nama tugas tidak boleh kosong
- Mata kuliah harus diisi
- Deadline tidak boleh kurang dari hari ini
- Tingkat kesulitan harus dipilih

## 🎨 UI/UX Design

### Warna
- Primary: `#4F46E5` (Indigo)
- Secondary: `#22C55E` (Green)
- Danger: `#EF4444` (Red)
- Background: `#F8FAFC` (Light)

### Komponen
- Responsive sidebar
- Clean dashboard
- Modern form design
- Loading animations
- Toast notifications
- Modal dialogs

### Responsive
- Mobile: < 480px
- Tablet: 481px - 768px
- Desktop: > 768px

## 📚 Dokumentasi Lengkap

Untuk dokumentasi teknis yang lebih detail, lihat:
- [DOKUMENTASI.md](DOKUMENTASI.md) - Dokumentasi teknis
- [WATERFALL.md](WATERFALL.md) - Metodologi Waterfall

## 👨‍💻 Developer

ReminderKu AI dikembangkan sebagai aplikasi manajemen tugas untuk mahasiswa.

## 📄 License

MIT License - Bebas digunakan untuk keperluan apapun

## 📞 Support

Untuk pertanyaan atau issues, silakan buat issue di repository ini.

## 🚀 Rencana Fitur Masa Depan

- [ ] Export tugas ke PDF
- [ ] Reminder via email
- [ ] Integrasi dengan Google Calendar
- [ ] Kolaborasi antar pengguna
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard lebih detail
- [ ] Dark mode
- [ ] Multi-language support

---

**Happy Productivity! 🎓**
