# DOKUMENTASI TEKNIS - ReminderKu AI

## 📋 Daftar Isi
1. [Arsitektur Sistem](#arsitektur-sistem)
2. [Database Schema](#database-schema)
3. [API Documentation](#api-documentation)
4. [Authentication Flow](#authentication-flow)
5. [AI Integration](#ai-integration)
6. [Error Handling](#error-handling)
7. [Performance Optimization](#performance-optimization)

---

## 🏗️ Arsitektur Sistem

### Diagram Arsitektur

```
┌─────────────────────────────────────────────────────┐
│                  CLIENT LAYER                        │
│  (HTML5, CSS3, JavaScript - Browser)                 │
└────────────────────┬────────────────────────────────┘
                     │
                     │ HTTP/REST
                     │
┌────────────────────▼────────────────────────────────┐
│              API GATEWAY / SERVER                    │
│  (Express.js - Port 3000)                           │
├────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌───────────┐ │
│  │ Auth Routes  │  │ Task Routes  │  │ AI Routes │ │
│  └──────────────┘  └──────────────┘  └───────────┘ │
│  ┌──────────────┐                                   │
│  │ User Routes  │                                   │
│  └──────────────┘                                   │
└────────────────────┬────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
┌────────────────────────────────────┐
│      DATABASE LAYER                │
│  (MySQL)                           │
│  - users                           │
│  - tasks                           │
│  - ai_recommendations              │
└────────────────────────────────────┘
        │
        ▼
┌────────────────────────────────────┐
│    EXTERNAL AI SERVICE             │
│  (Groq API)                        │
│  - Chat Completions                │
└────────────────────────────────────┘
```

### Component Architecture

```
Frontend/
├── View Layer (HTML)
│   ├── Landing Page
│   ├── Auth Pages
│   ├── Dashboard
│   └── Detail Pages
│
├── Presentation Layer (CSS)
│   ├── Global Styles
│   ├── Dashboard Styles
│   └── Responsive Design
│
└── Logic Layer (JavaScript)
    ├── Authentication
    ├── Task Management
    ├── AI Integration
    └── Utilities

Backend/
├── API Routes
├── Business Logic (Controllers)
├── Database Access
└── External Service Integration
```

---

## 💾 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Primary key
- `nama`: Nama lengkap pengguna
- `email`: Email unik
- `password`: Hashed password (bcryptjs)
- `created_at`: Timestamp pendaftaran
- `updated_at`: Timestamp update terakhir

---

### Tasks Table
```sql
CREATE TABLE tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    nama_tugas VARCHAR(255) NOT NULL,
    mata_kuliah VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    deadline DATE NOT NULL,
    kesulitan ENUM('Mudah', 'Sedang', 'Sulit') NOT NULL,
    status ENUM('Belum Selesai', 'Selesai') DEFAULT 'Belum Selesai',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Fields:**
- `id`: Primary key
- `user_id`: Foreign key ke users
- `nama_tugas`: Nama/judul tugas
- `mata_kuliah`: Nama mata kuliah
- `deskripsi`: Deskripsi detail tugas
- `deadline`: Tanggal deadline
- `kesulitan`: Tingkat kesulitan (Mudah/Sedang/Sulit)
- `status`: Status tugas (Belum Selesai/Selesai)

---

### AI Recommendations Table
```sql
CREATE TABLE ai_recommendations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_id INT NOT NULL,
    hasil_ai LONGTEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
);
```

**Fields:**
- `id`: Primary key
- `task_id`: Foreign key ke tasks
- `hasil_ai`: Hasil rekomendasi dari AI (LONGTEXT)
- `created_at`: Timestamp pembuatan rekomendasi

---

### Entity Relationship Diagram (ERD)

```
┌─────────────────────┐
│      users          │
├─────────────────────┤
│ id (PK)             │
│ nama                │
│ email (UNIQUE)      │
│ password            │
│ created_at          │
│ updated_at          │
└──────────┬──────────┘
           │ (1:N)
           │
┌──────────▼──────────┐
│      tasks          │
├─────────────────────┤
│ id (PK)             │
│ user_id (FK)        │
│ nama_tugas          │
│ mata_kuliah         │
│ deskripsi           │
│ deadline            │
│ kesulitan           │
│ status              │
│ created_at          │
│ updated_at          │
└──────────┬──────────┘
           │ (1:N)
           │
┌──────────▼────────────────────┐
│  ai_recommendations           │
├───────────────────────────────┤
│ id (PK)                       │
│ task_id (FK)                  │
│ hasil_ai                      │
│ created_at                    │
│ updated_at                    │
└───────────────────────────────┘
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Response Format
```json
{
  "success": true/false,
  "message": "Status message",
  "data": {}
}
```

---

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "nama": "John Doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Pendaftaran berhasil"
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Email sudah terdaftar"
}
```

---

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "userId": 1,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Task Endpoints

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer {token}
```

**Response:**
```json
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

---

#### Get Task by ID
```http
GET /tasks/1
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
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
}
```

---

#### Create Task
```http
POST /tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "nama_tugas": "Tugas Algoritma",
  "mata_kuliah": "Struktur Data",
  "deskripsi": "Implementasi binary tree",
  "deadline": "2024-06-20",
  "kesulitan": "Sulit"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Tugas berhasil ditambahkan",
  "data": {
    "id": 1
  }
}
```

---

#### Update Task
```http
PUT /tasks/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "nama_tugas": "Tugas Algoritma Updated",
  "mata_kuliah": "Struktur Data",
  "deskripsi": "Implementasi AVL tree",
  "deadline": "2024-06-25",
  "kesulitan": "Sulit"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Tugas berhasil diupdate"
}
```

---

#### Complete Task
```http
PUT /tasks/1/complete
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Tugas berhasil ditandai selesai"
}
```

---

#### Delete Task
```http
DELETE /tasks/1
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Tugas berhasil dihapus"
}
```

---

### AI Endpoints

#### Generate Recommendation
```http
POST /ai/recommend
Authorization: Bearer {token}
Content-Type: application/json

{
  "taskId": 1,
  "prompt": "Anda adalah asisten manajemen waktu mahasiswa..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Rekomendasi AI berhasil dibuat",
  "data": {
    "id": 1,
    "hasil_rekomendasi": "PRIORITAS: Sedang\n\nJADWAL PENGERJAAN:..."
  }
}
```

---

#### Get All Recommendations
```http
GET /ai/recommendations
Authorization: Bearer {token}
```

**Response:**
```json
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

---

### User Endpoints

#### Get Profile
```http
GET /users/profile
Authorization: Bearer {token}
```

**Response:**
```json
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

---

## 🔐 Authentication Flow

### JWT Token Flow

```
1. User Login
   └─> POST /auth/login
       ├─> Check email exists
       ├─> Compare password with hash
       └─> Generate JWT Token
           └─> Token stored in localStorage

2. API Request
   └─> Include Authorization header
       └─> GET /tasks
           ├─> Authorization: Bearer {token}
           └─> Verify token in middleware
               ├─> Decode token
               ├─> Extract userId
               └─> Attach to request object

3. Token Verification
   └─> verifyToken middleware
       ├─> Extract token from header
       ├─> Verify signature
       ├─> Check expiration
       └─> Proceed or return 401
```

### Middleware Flow

```javascript
// Middleware untuk memverifikasi token
app.use(verifyToken);
│
├─> Check Authorization header
├─> Extract Bearer token
├─> Verify with JWT_SECRET
├─> Attach userId ke req
└─> Next middleware/route
```

---

## 🤖 AI Integration

### Groq API Integration

```
Frontend Request
    ↓
Generate Prompt
    ↓
Send to Backend
    ↓
Call Groq API
├─ Endpoint: https://api.groq.com/openai/v1/chat/completions
├─ Auth: Bearer {GROQ_API_KEY}
├─ Model: mixtral-8x7b-32768
└─ Max Tokens: 1000
    ↓
Parse Response
    ↓
Save to Database
    ↓
Return to Frontend
```

### Prompt Template

```
Anda adalah asisten manajemen waktu mahasiswa. 
Berdasarkan data tugas berikut, tentukan prioritas tugas, 
buat jadwal pengerjaan harian hingga deadline, 
dan berikan tips produktivitas.

Data Tugas:
- Nama: {nama_tugas}
- Mata Kuliah: {mata_kuliah}
- Deskripsi: {deskripsi}
- Deadline: {deadline}
- Tingkat Kesulitan: {kesulitan}
- Hari Tersisa: {days_left} hari

Format Output:
1. PRIORITAS: [tinggi/sedang/rendah]
2. JADWAL PENGERJAAN: [rencana hari per hari]
3. ESTIMASI WAKTU: [berapa jam per hari]
4. TIPS PRODUKTIVITAS: [3-5 tips]
```

### Fallback Mechanism

Jika Groq API gagal:
1. System menangkap error
2. Generate mock recommendation
3. Return response dengan data mock
4. User masih bisa melihat rekomendasi

---

## ⚠️ Error Handling

### Frontend Error Handling

```javascript
try {
  const response = await apiCall('/endpoint');
  // Success handling
} catch (error) {
  // Show toast error
  showToast(error.message, 'error');
  // Log for debugging
  console.error('Error:', error);
}
```

### Backend Error Handling

```javascript
try {
  // Business logic
} catch (error) {
  console.error('Error:', error);
  res.status(500).json({
    success: false,
    message: error.message || 'Internal server error'
  });
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET/PUT request |
| 201 | Created | Successful POST request |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing/invalid token |
| 404 | Not Found | Resource tidak ditemukan |
| 500 | Server Error | Internal error |

---

## 🚀 Performance Optimization

### Database Optimization

**Indexes:**
```sql
-- Primary Keys
PRIMARY KEY (id)

-- Foreign Keys
INDEX idx_user_id (user_id)
INDEX idx_task_id (task_id)

-- Search & Filter
INDEX idx_email (email)
INDEX idx_status (status)
INDEX idx_deadline (deadline)

-- Date Queries
INDEX idx_created_at (created_at)

-- Compound Indexes
INDEX idx_tasks_user_deadline (user_id, deadline)
```

### Query Optimization

**Avoid N+1 queries:**
```javascript
// ❌ Bad
const users = await getAllUsers();
for (let user of users) {
  const tasks = await getTasksByUser(user.id); // N+1 queries
}

// ✅ Good
const users = await getAllUsersWithTasks(); // Single query with JOIN
```

**Use Connection Pool:**
```javascript
// Reuse database connections
const pool = mysql.createPool(dbConfig);
const connection = await pool.getConnection();
```

### Frontend Optimization

**Code Splitting:**
```javascript
// Separate files for different concerns
- script.js (global utilities)
- auth.js (authentication)
- task.js (task management)
- ai.js (AI features)
```

**Caching:**
```javascript
// Cache user data
localStorage.setItem('token', token);
```

**Event Delegation:**
```javascript
// Use event delegation for dynamic elements
document.addEventListener('click', (e) => {
  if (e.target.matches('.task-item')) {
    // Handle click
  }
});
```

---

## 🧪 Testing Checklist

### Backend Testing
- [ ] Register dengan data valid
- [ ] Register dengan email duplikat
- [ ] Register dengan password < 8 char
- [ ] Login dengan email/password valid
- [ ] Login dengan email/password salah
- [ ] Create task dengan data valid
- [ ] Create task dengan field kosong
- [ ] Update task yang milik user
- [ ] Delete task dan related recommendations
- [ ] Generate AI recommendation

### Frontend Testing
- [ ] Form validation
- [ ] Error handling
- [ ] Loading states
- [ ] Responsive design
- [ ] Toast notifications
- [ ] Modal interactions
- [ ] API integration

---

## 📊 Monitoring & Logging

### Server Logs
```bash
# Backend logs
npm run dev  # Shows all requests and errors
```

### Browser Console
```javascript
// Check for errors
console.error('Error:', error);
console.warn('Warning:', warning);
```

### Database Query Logs
```bash
# Enable in MySQL
SET GLOBAL general_log = 'ON';
```

---

Terakhir diupdate: 2024-06-09
