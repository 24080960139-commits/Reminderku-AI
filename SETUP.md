# SETUP GUIDE - ReminderKu AI

## 🚀 Quick Start (5 Menit)

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MySQL Server ([Download](https://dev.mysql.com/downloads/mysql/))
- Text Editor (VS Code recommended)

### Step 1: Clone/Download Project
```bash
# Jika menggunakan git
git clone <repository-url>
cd ReminderKuAI

# Atau extract jika sudah di-download
```

### Step 2: Setup Database

**Windows:**
```bash
# Buka Command Prompt
cd "C:\Program Files\MySQL\MySQL Server 8.0\bin"
mysql -u root -p

# Di MySQL console, jalankan:
mysql> source "path\to\database\reminderku.sql"
```

**Mac/Linux:**
```bash
mysql -u root -p < database/reminderku.sql
```

**Atau Manual:**
```bash
# 1. Buka MySQL Workbench atau console
# 2. Copy paste isi file database/reminderku.sql
# 3. Execute
```

### Step 3: Setup Backend

```bash
# Navigate ke folder backend
cd backend

# Install dependencies
npm install

# Copy .env.example ke .env
cp .env.example .env

# Edit .env dengan text editor
# Sesuaikan DB_PASSWORD sesuai MySQL Anda

# Start server
npm start
# Server berjalan di http://localhost:3000
```

### Step 4: Open Frontend

```bash
# Di browser, buka:
http://localhost:3000

# Atau gunakan Live Server extension di VS Code
```

### Step 5: Test Aplikasi

1. Buka halaman login
2. Klik "Daftar"
3. Isi form dengan data test:
   - Nama: Test User
   - Email: test@example.com
   - Password: test12345
4. Klik tombol Daftar
5. Login dengan email dan password yang sudah dibuat
6. Explore aplikasi

---

## 🔧 Troubleshooting

### Error: "Can't connect to MySQL"
**Solusi:**
1. Pastikan MySQL service running
2. Cek DB_HOST, DB_USER, DB_PASSWORD di .env
3. Pastikan database sudah dibuat

```bash
# Windows - Start MySQL
net start MySQL80

# Mac - Start MySQL
mysql.server start

# Linux
sudo service mysql start
```

### Error: "Port 3000 already in use"
**Solusi:**
```bash
# Ubah PORT di .env ke port lain (3001, 3002, dll)
# Atau kill process yang sedang menggunakan port 3000

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Error: "Module not found"
**Solusi:**
```bash
# Pastikan sudah di folder backend
cd backend

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### API Error: "CORS blocked"
**Solusi:**
CORS sudah dikonfigurasi di server.js, jika masih error:
1. Pastikan backend running
2. Check browser console untuk error detail
3. Pastikan API_BASE_URL di script.js benar (http://localhost:3000/api)

### AI API tidak berfungsi
**Solusi:**
1. Check GROQ_API_KEY di .env sudah benar
2. Jika tidak punya API key, daftarkan di https://console.groq.com
3. Sistem akan gunakan mock response jika API error

---

## 📚 Development Mode

```bash
# Install nodemon untuk auto-reload (opsional)
npm install -D nodemon

# Di backend/package.json, sudah ada:
"dev": "nodemon server.js"

# Jalankan
npm run dev
```

---

## 🧪 Testing Aplikasi

### Test Data (di database sudah ada)
```
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123
```

### Manual Test Checklist
- [ ] Register user baru
- [ ] Login dengan user baru
- [ ] Tambah tugas baru
- [ ] Edit tugas
- [ ] Lihat detail tugas
- [ ] Generate AI recommendation
- [ ] Lihat riwayat AI
- [ ] Tandai tugas selesai
- [ ] Hapus tugas
- [ ] Lihat profil
- [ ] Logout
- [ ] Cek responsive di mobile

---

## 📁 Folder Structure

```
ReminderKuAI/
├── index.html           # Landing page
├── login.html           # Login page
├── register.html        # Register page
├── dashboard.html       # Main dashboard
├── tambah-tugas.html    # Add task page
├── detail-tugas.html    # Task detail page
├── riwayat-ai.html      # AI history page
│
├── css/
│   ├── style.css        # Global styles
│   └── dashboard.css    # Dashboard styles
│
├── js/
│   ├── script.js        # Global utilities
│   ├── auth.js          # Auth functions
│   ├── task.js          # Task functions
│   └── ai.js            # AI functions
│
├── backend/
│   ├── server.js        # Main server
│   ├── package.json     # Dependencies
│   ├── .env             # Environment vars
│   │
│   ├── config/
│   │   ├── config.js    # Configuration
│   │   └── middleware.js # Middleware
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   ├── ai.js
│   │   └── users.js
│   │
│   └── controllers/
│       ├── authController.js
│       ├── taskController.js
│       ├── aiController.js
│       └── userController.js
│
├── database/
│   └── reminderku.sql   # Database schema
│
└── docs/
    ├── README.md        # Main documentation
    ├── DOKUMENTASI.md   # Technical docs
    └── WATERFALL.md     # Waterfall methodology
```

---

## 🔐 Security Checklist

Before deploying to production:
- [ ] Change JWT_SECRET di .env
- [ ] Disable debug mode (NODE_ENV=production)
- [ ] Use strong database password
- [ ] Update Groq API key
- [ ] Enable HTTPS
- [ ] Setup rate limiting
- [ ] Add input validation
- [ ] Setup logging
- [ ] Backup database daily

---

## 📝 Next Steps

1. **Customize Theme**: Edit colors di css/style.css
2. **Setup Email**: Implementasikan email notifications
3. **Deploy**: Host ke AWS, Heroku, atau Digital Ocean
4. **Mobile App**: Build React Native app
5. **Analytics**: Tambahkan advanced dashboard

---

## 💬 Support

Jika ada pertanyaan atau issue:
1. Cek FAQ di README.md
2. Lihat error message di browser console
3. Check server logs
4. Baca technical documentation

---

**Happy Coding! 🚀**
