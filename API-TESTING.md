# 🧪 API TESTING GUIDE

## Quick Reference untuk Testing ReminderKu AI API

### Base URL
```
http://localhost:3000/api
```

---

## 🔐 Authentication Endpoints

### 1. Register User
```
POST /auth/register
Content-Type: application/json

Request:
{
  "nama": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response Success (201):
{
  "success": true,
  "message": "Pendaftaran berhasil"
}

Response Error (400):
{
  "success": false,
  "message": "Email sudah terdaftar"
}
```

### 2. Login User
```
POST /auth/login
Content-Type: application/json

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response Success (200):
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "userId": 1,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}

Response Error (401):
{
  "success": false,
  "message": "Email atau password salah"
}
```

**Save Token untuk digunakan di request berikutnya:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 📋 Task Endpoints

### Semua task endpoint memerlukan Authorization header!

### 1. Get All Tasks
```
GET /tasks
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "nama_tugas": "Tugas Algoritma",
      "mata_kuliah": "Struktur Data",
      "deskripsi": "Implementasi binary tree",
      "deadline": "2024-06-20",
      "kesulitan": "Sulit",
      "status": "Belum Selesai",
      "created_at": "2024-06-10 10:00:00"
    }
  ]
}
```

### 2. Get Single Task
```
GET /tasks/1
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 1,
    "nama_tugas": "Tugas Algoritma",
    ...
  }
}

Response Error (404):
{
  "success": false,
  "message": "Tugas tidak ditemukan"
}
```

### 3. Create Task
```
POST /tasks
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "nama_tugas": "Tugas Algoritma",
  "mata_kuliah": "Struktur Data",
  "deskripsi": "Implementasi binary tree",
  "deadline": "2024-06-20",
  "kesulitan": "Sulit"
}

Response Success (201):
{
  "success": true,
  "message": "Tugas berhasil ditambahkan",
  "data": {
    "id": 1
  }
}

Response Error (400):
{
  "success": false,
  "message": "Field wajib harus diisi"
}
```

### 4. Update Task
```
PUT /tasks/1
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "nama_tugas": "Tugas Algoritma Updated",
  "mata_kuliah": "Struktur Data",
  "deskripsi": "Implementasi AVL tree",
  "deadline": "2024-06-25",
  "kesulitan": "Sulit"
}

Response Success (200):
{
  "success": true,
  "message": "Tugas berhasil diupdate"
}
```

### 5. Complete Task
```
PUT /tasks/1/complete
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "message": "Tugas berhasil ditandai selesai"
}
```

### 6. Delete Task
```
DELETE /tasks/1
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "message": "Tugas berhasil dihapus"
}
```

---

## 🤖 AI Recommendation Endpoints

### 1. Generate Recommendation
```
POST /ai/recommend
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "taskId": 1,
  "prompt": "Anda adalah asisten manajemen waktu mahasiswa. Berdasarkan data tugas berikut, tentukan prioritas tugas, buat jadwal pengerjaan harian hingga deadline, dan berikan tips produktivitas.\n\nData Tugas:\n- Nama: Tugas Algoritma\n- Mata Kuliah: Struktur Data\n- Deskripsi: Implementasi binary tree\n- Deadline: 2024-06-20\n- Tingkat Kesulitan: Sulit\n- Hari Tersisa: 7 hari"
}

Response Success (200):
{
  "success": true,
  "message": "Rekomendasi AI berhasil dibuat",
  "data": {
    "id": 1,
    "hasil_rekomendasi": "PRIORITAS: Sedang\n\nJADWAL PENGERJAAN:..."
  }
}
```

### 2. Get All Recommendations
```
GET /ai/recommendations
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "data": [
    {
      "id": 1,
      "task_id": 1,
      "hasil_ai": "PRIORITAS: Sedang...",
      "created_at": "2024-06-10 15:30:00",
      "task_name": "Tugas Algoritma"
    }
  ]
}
```

### 3. Get Single Recommendation
```
GET /ai/recommendations/1
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "data": {
    "id": 1,
    "task_id": 1,
    "hasil_ai": "PRIORITAS: Sedang...",
    "created_at": "2024-06-10 15:30:00",
    "task_name": "Tugas Algoritma"
  }
}
```

### 4. Delete Recommendation
```
DELETE /ai/recommendations/1
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "message": "Rekomendasi berhasil dihapus"
}
```

---

## 👤 User Endpoints

### 1. Get User Profile
```
GET /users/profile
Authorization: Bearer {token}

Response Success (200):
{
  "success": true,
  "data": {
    "id": 1,
    "nama": "John Doe",
    "email": "john@example.com",
    "created_at": "2024-06-01",
    "totalTasks": 5
  }
}
```

### 2. Update Profile
```
PUT /users/profile
Authorization: Bearer {token}
Content-Type: application/json

Request:
{
  "nama": "John Updated",
  "email": "john.updated@example.com"
}

Response Success (200):
{
  "success": true,
  "message": "Profil berhasil diupdate"
}
```

---

## 🧪 Testing dengan Postman/cURL

### Contoh dengan cURL

**1. Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**2. Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**3. Get Tasks (gunakan token dari login):**
```bash
curl -X GET http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**4. Create Task:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "nama_tugas": "Tugas Algoritma",
    "mata_kuliah": "Struktur Data",
    "deskripsi": "Implementasi binary tree",
    "deadline": "2024-06-20",
    "kesulitan": "Sulit"
  }'
```

---

## ✅ Manual Test Checklist

### Authentication Flow
- [ ] Register dengan data valid
- [ ] Register dengan email duplikat → Error
- [ ] Register dengan password < 8 char → Error
- [ ] Login dengan data valid → Get token
- [ ] Login dengan password salah → Error
- [ ] Use token untuk API calls

### Task Management
- [ ] Create task dengan data valid
- [ ] Create task dengan field kosong → Error
- [ ] Get all tasks (harus 1+ tasks)
- [ ] Get single task
- [ ] Get non-existent task → Error 404
- [ ] Update task (milik user)
- [ ] Try update task orang lain → Error 404
- [ ] Complete task (status jadi Selesai)
- [ ] Delete task
- [ ] Verify deleted task via GET

### AI Recommendations
- [ ] Generate recommendation untuk task
- [ ] Get all recommendations
- [ ] Get single recommendation
- [ ] Delete recommendation
- [ ] Verify deleted recommendation

### Authorization
- [ ] Call task endpoint tanpa token → Error 401
- [ ] Call task endpoint dengan invalid token → Error 401
- [ ] Call task endpoint dengan valid token → Success

---

## 📊 Common HTTP Status Codes

| Code | Meaning | Contoh Kasus |
|------|---------|------------|
| 200 | OK | GET task berhasil |
| 201 | Created | POST task berhasil |
| 400 | Bad Request | Field validation error |
| 401 | Unauthorized | Missing/invalid token |
| 404 | Not Found | Task tidak ditemukan |
| 500 | Server Error | Database error |

---

## 🔍 Debug Tips

1. **Check Console Logs**
   ```
   Browser: F12 → Console tab
   Backend: npm run dev (sudah menampilkan logs)
   ```

2. **Check Network Tab**
   - F12 → Network tab
   - Filter: XHR
   - Click request untuk detail
   - Lihat Request/Response

3. **Check Database**
   ```bash
   # Connect ke MySQL
   mysql -u root -p
   use reminderku_ai;
   
   # Check data
   SELECT * FROM users;
   SELECT * FROM tasks WHERE user_id = 1;
   SELECT * FROM ai_recommendations;
   ```

4. **Test API Locally First**
   - Gunakan Postman/cURL
   - Test setiap endpoint
   - Verify response format

---

## 🚀 Testing Workflow

```
1. Start Backend
   └─ npm start (di folder backend)

2. Setup Database
   └─ Import database/reminderku.sql

3. Test dengan Postman/cURL
   ├─ Register user
   ├─ Login user
   ├─ Create task
   ├─ Generate recommendation
   └─ Verify response

4. Test di Frontend
   ├─ Open http://localhost:3000
   ├─ Register akun
   ├─ Login
   ├─ Add task
   ├─ Generate AI
   └─ Verify UI updates

5. Test Responsiveness
   ├─ Open DevTools
   ├─ Toggle device toolbar
   ├─ Test di mobile/tablet
   └─ Verify layout
```

---

**Happy Testing! 🧪**

Last updated: 2024-06-09
