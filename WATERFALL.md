# WATERFALL METHODOLOGY - ReminderKu AI

## 📑 Daftar Isi
1. [Pengenalan Metodologi Waterfall](#pengenalan-metodologi-waterfall)
2. [Fase 1: Analisis Kebutuhan](#fase-1-analisis-kebutuhan)
3. [Fase 2: Desain Sistem](#fase-2-desain-sistem)
4. [Fase 3: Implementasi](#fase-3-implementasi)
5. [Fase 4: Pengujian](#fase-4-pengujian)
6. [Fase 5: Pemeliharaan](#fase-5-pemeliharaan)

---

## 🔍 Pengenalan Metodologi Waterfall

Metodologi **Waterfall** adalah model pengembangan software yang bersifat **linear dan sekuensial**. Setiap fase harus selesai sebelum fase berikutnya dimulai. Model ini cocok untuk proyek dengan requirement yang jelas dan stabil.

### Karakteristik Waterfall:
- ✅ Linear - Satu fase setelah fase lain
- ✅ Dokumentasi lengkap di setiap fase
- ✅ Tidak ada overlapping fase
- ✅ Cocok untuk proyek dengan scope jelas
- ✅ Sulit untuk perubahan di tengah pengembangan

### Alur Waterfall

```
┌──────────────────────────────────────────────────────────────┐
│                   Analisis Kebutuhan                          │
│            (Requirements Analysis & Gathering)                │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                      Desain Sistem                            │
│              (System Design & Architecture)                   │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                    Implementasi                               │
│                  (Development & Coding)                       │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                      Pengujian                                │
│            (Testing & Quality Assurance)                      │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                    Pemeliharaan                               │
│        (Maintenance & Support & Enhancement)                 │
└──────────────────────────────────────────────────────────────┘
```

---

## 📋 FASE 1: ANALISIS KEBUTUHAN

### 1.1 Tujuan Fase
Mengidentifikasi dan mendokumentasikan **semua kebutuhan** sistem ReminderKu AI secara detail dan terukur.

### 1.2 Aktivitas Analisis

#### A. Identifikasi Stakeholder
**Stakeholder Utama:**
- Mahasiswa (End User)
- Dosen/Akademik
- Admin Sistem
- Tim Pengembang

#### B. Gathering Requirements

**Functional Requirements:**

| No. | Requirement | Deskripsi |
|-----|-------------|-----------|
| FR1 | User Registration | Pengguna dapat mendaftar dengan email dan password |
| FR2 | User Login | Pengguna dapat login dengan email dan password |
| FR3 | Add Task | Pengguna dapat menambahkan tugas baru |
| FR4 | Edit Task | Pengguna dapat mengubah detail tugas |
| FR5 | Delete Task | Pengguna dapat menghapus tugas |
| FR6 | View Tasks | Pengguna dapat melihat daftar tugas |
| FR7 | Complete Task | Pengguna dapat menandai tugas sebagai selesai |
| FR8 | AI Recommendation | Sistem dapat generate jadwal dari AI |
| FR9 | View History | Pengguna dapat melihat riwayat rekomendasi AI |
| FR10 | User Profile | Pengguna dapat melihat dan edit profil |
| FR11 | Dashboard | Sistem menampilkan statistik dan dashboard |
| FR12 | Logout | Pengguna dapat logout |

**Non-Functional Requirements:**

| No. | Requirement | Deskripsi | Target |
|-----|-------------|-----------|--------|
| NFR1 | Performance | Response time API | < 2 detik |
| NFR2 | Availability | System uptime | 99% |
| NFR3 | Security | Password hashing | bcryptjs |
| NFR4 | Security | Token based auth | JWT |
| NFR5 | Scalability | Concurrent users | 1000 users |
| NFR6 | Usability | Mobile responsive | All devices |
| NFR7 | Reliability | Data backup | Daily |
| NFR8 | Maintainability | Code documentation | 100% |

#### C. User Stories

```
As a mahasiswa,
I want to add a task with deadline and difficulty level,
So that I can organize my academic work.

As a mahasiswa,
I want to generate AI schedule for my tasks,
So that I can work efficiently with optimal time management.

As a mahasiswa,
I want to view my task history and AI recommendations,
So that I can track my progress and learn from previous plans.

As a mahasiswa,
I want to mark tasks as complete,
So that I can track my productivity.

As a developer,
I want to have secure authentication,
So that user data is protected.
```

#### D. Use Cases

**Use Case 1: Register & Login**
```
Actor: Pengguna Baru
Precondition: Pengguna tidak memiliki akun
Flow:
1. Pengguna membuka aplikasi
2. Klik tombol "Daftar"
3. Isi form dengan nama, email, password
4. Sistem validasi email unik dan password min 8 char
5. Sistem create akun dan hash password
6. Pengguna login dengan email dan password
7. Sistem generate JWT token
8. Pengguna masuk ke dashboard

Postcondition: Pengguna berhasil login dan dapat mengakses aplikasi
```

**Use Case 2: Manage Task**
```
Actor: Pengguna yang sudah login
Precondition: Pengguna sudah authenticated

Flow Add Task:
1. Pengguna klik "+ Tambah Tugas"
2. Isi form dengan detail tugas
3. Pilih deadline dan kesulitan
4. Klik "Simpan"
5. Sistem validasi semua field
6. Sistem insert ke database
7. Redirect ke dashboard

Flow Complete Task:
1. Pengguna buka detail tugas
2. Klik "Tandai Selesai"
3. Sistem update status = 'Selesai'
4. Refresh statistik dashboard

Postcondition: Task berhasil dikelola
```

**Use Case 3: Generate AI Recommendation**
```
Actor: Pengguna
Precondition: Ada task yang belum selesai

Flow:
1. Pengguna buka detail tugas
2. Klik "Generate Jadwal AI"
3. Sistem kirim data ke Groq API
4. AI memproses dan return rekomendasi
5. Sistem simpan ke database
6. Tampilkan hasil rekomendasi
7. Pengguna dapat view riwayat

Postcondition: Rekomendasi berhasil dibuat dan disimpan
```

### 1.3 Data Flow Diagram (DFD)

#### DFD Level 0
```
                  Mahasiswa
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
    ┌────────────────────────────────────┐
    │     ReminderKu AI System           │
    │  (Task Management + AI)            │
    │                                    │
    └────────────────────────────────────┘
        │            │            │
        ▼            ▼            ▼
    Database    Groq API    Email Service
```

#### DFD Level 1

```
Mahasiswa
    │
    ├─→ [1. Authentication] → User DB
    │
    ├─→ [2. Task CRUD] → Task DB
    │
    ├─→ [3. Generate AI] → Groq API
    │           │
    │           └─→ Recommendation DB
    │
    └─→ [4. View History] → Recommendation DB
```

### 1.4 Constraint & Limitation

**Technical Constraints:**
- Database: MySQL
- Backend: Node.js + Express
- Frontend: Vanilla JavaScript (no framework)
- AI Service: Groq API (free tier)

**Business Constraints:**
- Budget terbatas (menggunakan free tier)
- Timeline: 2 minggu
- Team size: 1 developer

**Regulatory:**
- GDPR compliance untuk data pengguna
- Privacy policy harus ada

---

## 🎨 FASE 2: DESAIN SISTEM

### 2.1 Tujuan Fase
Membuat blueprint lengkap sistem sebelum coding dimulai.

### 2.2 Architecture Design

#### 2.2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│           Client Layer (Frontend)                    │
│  • HTML5                                             │
│  • CSS3 (Responsive)                                 │
│  • JavaScript Vanilla (ES6+)                         │
│  • Local Storage untuk token                         │
└──────────────────────┬────────────────────────────────┘
                       │ HTTP/REST
                       │ JSON
┌──────────────────────▼────────────────────────────────┐
│           Server Layer (Backend)                     │
│  • Express.js                                        │
│  • RESTful API                                       │
│  • JWT Authentication                               │
│  • Business Logic                                    │
└──────────────────────┬────────────────────────────────┘
                       │ SQL Query
┌──────────────────────▼────────────────────────────────┐
│           Data Layer (Database)                      │
│  • MySQL                                             │
│  • Connection Pool                                   │
│  • Prepared Statements                               │
└──────────────────────────────────────────────────────┘
        │
        ├─→ User Data
        ├─→ Task Data
        └─→ Recommendation Data

        ┌──────────────────────────────┐
        │   External Services          │
        ├──────────────────────────────┤
        │   • Groq API (AI)            │
        │   • Optional: Email Service  │
        └──────────────────────────────┘
```

#### 2.2.2 Database Design

```
Users (1:N) Tasks (1:N) AI_Recommendations
│           │                  │
├─ id        ├─ id              ├─ id
├─ nama      ├─ user_id         ├─ task_id
├─ email     ├─ nama_tugas       ├─ hasil_ai
├─ password  ├─ mata_kuliah      ├─ created_at
├─ created_at├─ deskripsi        
└─ updated_at├─ deadline         
            ├─ kesulitan        
            ├─ status           
            ├─ created_at       
            └─ updated_at       
```

### 2.3 API Design

#### Request/Response Format

**Login Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "success": true,
  "message": "Login berhasil",
  "data": {
    "userId": 1,
    "token": "eyJhbGc..."
  }
}
```

**Create Task Request:**
```json
{
  "nama_tugas": "Tugas Algoritma",
  "mata_kuliah": "Struktur Data",
  "deskripsi": "Implementasi binary tree",
  "deadline": "2024-06-20",
  "kesulitan": "Sulit"
}
```

**AI Recommendation Request:**
```json
{
  "taskId": 1,
  "prompt": "Anda adalah asisten manajemen waktu..."
}
```

### 2.4 UI/UX Design

#### Color Scheme
```
Primary:    #4F46E5 (Indigo)
Secondary:  #22C55E (Green)
Danger:     #EF4444 (Red)
Warning:    #F59E0B (Amber)
Background: #F8FAFC (Light Gray)
Surface:    #FFFFFF (White)
Text:       #1E293B (Dark)
```

#### Wireframe Landing Page
```
┌──────────────────────────────────────────┐
│   LOGO    [Link1] [Link2] [Login] [Daftar]  │
├──────────────────────────────────────────┤
│         Manajemen Tugas Cerdas dengan AI │
│     Atur tugas kuliah dengan jadwal otomatis
│           [Mulai Sekarang Button]         │
├──────────────────────────────────────────┤
│  📋 Kelola     🤖 AI        📊 Dashboard │
│  Fitur 1      Fitur 2        Fitur 3    │
├──────────────────────────────────────────┤
│                Footer                     │
└──────────────────────────────────────────┘
```

#### Wireframe Dashboard
```
┌──────────────────────────────────────────┐
│ SIDEBAR              │  TOP NAVBAR        │
│ • Dashboard          │  [Icon] User Name  │
│ • Tambah Tugas       │                    │
│ • Riwayat AI         │                    │
│ • Profil             ├────────────────────┤
│ • Logout             │                    │
│                      │  STAT CARDS        │
│                      │  [4 cards]         │
│                      ├────────────────────┤
│                      │  TASKS LIST        │
│                      │  [Task items]      │
│                      ├────────────────────┤
│                      │  AI HISTORY        │
│                      │  [Recent items]    │
└──────────────────────────────────────────┘
```

### 2.5 State Diagram

#### Authentication State
```
        ┌───────────────────┐
        │   Not Logged In   │
        └─────────┬─────────┘
                  │
         ┌────────┴────────┐
         │                 │
    Register           Login
         │                 │
         └─────────┬───────┘
                   │
            ┌──────▼───────┐
            │   Logged In  │
            │ (Has Token)  │
            └──────┬───────┘
                   │
                Logout
                   │
             ┌─────▼──────┐
             │ Not Logged │
             │    In      │
             └────────────┘
```

#### Task Status Flow
```
┌─────────────────────────┐
│   Create New Task       │
│   Status: Belum Selesai │
└───────────┬─────────────┘
            │
    ┌───────┴────────┐
    │                │
   Edit           View
    │                │
    │        ┌───────┴──────┐
    │        │              │
    │    Generate AI    Check Status
    │        │              │
    └────────┴──────┬───────┘
                    │
            ┌───────▼────────┐
            │  Mark Complete │
            │  Status: Selesai
            └────────────────┘
```

---

## 💻 FASE 3: IMPLEMENTASI

### 3.1 Tujuan Fase
Mengimplementasikan desain menjadi kode yang berfungsi.

### 3.2 Development Roadmap

#### Sprint 1: Setup & Authentication (3 hari)
- [ ] Setup project structure
- [ ] Create database schema
- [ ] Implement register endpoint
- [ ] Implement login endpoint
- [ ] Create auth middleware
- [ ] Build register/login frontend
- [ ] Test authentication flow

#### Sprint 2: Task Management (4 hari)
- [ ] Create task endpoints (CRUD)
- [ ] Build task form frontend
- [ ] Build task list display
- [ ] Build task detail page
- [ ] Implement edit task
- [ ] Implement delete task
- [ ] Implement complete task

#### Sprint 3: AI Integration (3 hari)
- [ ] Setup Groq API integration
- [ ] Create recommendation endpoint
- [ ] Build AI generation UI
- [ ] Build recommendation history page
- [ ] Test AI integration
- [ ] Create fallback mechanism

#### Sprint 4: Dashboard & Polish (2 hari)
- [ ] Build dashboard page
- [ ] Add statistics
- [ ] Build user profile page
- [ ] Responsive design refinement
- [ ] Code cleanup & documentation

### 3.3 Coding Standards

**JavaScript Style Guide:**
```javascript
// Use camelCase untuk variables
const taskName = 'Tugas Algoritma';

// Use PascalCase untuk classes/functions yang complex
class TaskManager {}

// Use arrow functions
const getTasks = async () => {};

// Use template literals
const message = `Hello ${name}`;

// Comments untuk logic kompleks
// Generate recommendation dengan AI Groq
async function generateRecommendation() {}

// Consistent spacing
if (condition) {
  doSomething();
}
```

**File Organization:**
```
backend/
├── server.js          // 1 file, main entry
├── routes/            // 1 file per feature
├── controllers/       // 1 file per feature
├── config/            // Shared config
└── package.json
```

### 3.4 Version Control Strategy

```
main branch (production)
    │
    └─ develop branch
         │
         ├─ feature/auth
         ├─ feature/tasks
         ├─ feature/ai
         └─ bugfix/login-error
```

---

## 🧪 FASE 4: PENGUJIAN

### 4.1 Tujuan Fase
Memastikan sistem berfungsi sesuai requirement dan bebas dari bug.

### 4.2 Test Plan

#### Unit Testing

**Authentication Tests:**
```javascript
describe('Authentication', () => {
  test('Register with valid data', async () => {
    // Test register endpoint
  });
  
  test('Reject duplicate email', async () => {
    // Test email validation
  });
  
  test('Reject weak password', async () => {
    // Test password validation
  });
});
```

**Task Management Tests:**
```javascript
describe('Task Management', () => {
  test('Create task with valid data', async () => {
    // Test create task
  });
  
  test('Update own task only', async () => {
    // Test authorization
  });
  
  test('Delete related recommendations', async () => {
    // Test cascade delete
  });
});
```

#### Integration Testing

**End-to-End Flow:**
```
1. User Registration
   └─> Register endpoint → DB → Email validation

2. User Login
   └─> Login endpoint → Password verify → Token generate

3. Add Task
   └─> Create task → DB → Update statistics

4. Generate AI
   └─> Send to Groq → Get response → Save to DB

5. View History
   └─> Query DB → Return formatted data
```

#### Manual Testing Checklist

| Feature | Test Case | Expected | Status |
|---------|-----------|----------|--------|
| Register | Valid data | User created | ✅ |
| Register | Duplicate email | Error message | ✅ |
| Register | Short password | Error message | ✅ |
| Login | Valid creds | Token received | ✅ |
| Login | Invalid creds | Error 401 | ✅ |
| Add Task | Valid data | Task created | ✅ |
| Add Task | Empty field | Validation error | ✅ |
| AI Gen | Task selected | Recommendation shown | ✅ |
| AI Gen | API down | Fallback response | ✅ |
| Delete | Own task | Task deleted | ✅ |
| Delete | Others task | Error 404 | ✅ |
| Responsive | Mobile | Sidebar hidden | ✅ |
| Responsive | Tablet | Layout adjusted | ✅ |

#### Performance Testing

```
Load Test:
- Concurrent users: 100
- Tasks per user: 10
- Expected response time: < 2 seconds
- Success rate: 99%

Stress Test:
- Max concurrent: 1000 users
- System should handle gracefully
- No data loss
```

### 4.3 Bug Report Template

```
Title: [Feature] Brief description

Environment:
- Browser: Chrome/Firefox/Safari
- OS: Windows/Mac/Linux
- Version: v1.0.0

Steps to Reproduce:
1. Navigate to page X
2. Click button Y
3. Enter data Z
4. Observe error

Expected Behavior:
- System should do A

Actual Behavior:
- System does B

Severity: [Critical/High/Medium/Low]

Attachments:
- Screenshot
- Console error
- Network logs
```

---

## 🔧 FASE 5: PEMELIHARAAN

### 5.1 Tujuan Fase
Memastikan sistem tetap berjalan dengan baik dan stabil.

### 5.2 Maintenance Tasks

#### Regular Maintenance

**Daily:**
```
- Monitor server logs
- Check system health
- Verify backups
```

**Weekly:**
```
- Database optimization
- Security updates check
- Performance review
- User support tickets
```

**Monthly:**
```
- Database backup test
- Security audit
- Performance report
- Feature request review
```

#### Backup Strategy

```
Database Backup:
- Frequency: Daily
- Retention: 30 days
- Location: Secure storage
- Recovery time objective (RTO): 1 hour
- Recovery point objective (RPO): 1 hour

Code Backup:
- Git repository
- GitHub/GitLab
- Multiple remotes
```

### 5.3 Monitoring & Logging

#### Server Monitoring

```
Metrics to Monitor:
- CPU usage < 70%
- Memory usage < 80%
- Disk space > 20% free
- Network latency < 100ms
- API response time < 2s
- Uptime > 99%
```

#### Application Logging

```
Log Levels:
- ERROR: System errors
- WARN: Warnings
- INFO: Important events
- DEBUG: Debugging info

Log Format:
[TIMESTAMP] [LEVEL] [MODULE] Message
[2024-06-09 10:30:45] [ERROR] [API] Database connection failed
```

### 5.4 Update & Enhancement

#### Version Management

```
Version Format: MAJOR.MINOR.PATCH
- 1.0.0 → 1.0.1 (patch fix)
- 1.0.0 → 1.1.0 (minor feature)
- 1.0.0 → 2.0.0 (major change)
```

#### Deployment Checklist

- [ ] All tests pass
- [ ] Code review completed
- [ ] Documentation updated
- [ ] Database migration ready
- [ ] Rollback plan prepared
- [ ] Team notified
- [ ] Deploy to staging
- [ ] Test in staging
- [ ] Deploy to production
- [ ] Monitor for errors
- [ ] Update changelog

#### Future Enhancements

```
Phase 2 (v1.1.0):
- Email notifications
- Google Calendar integration
- Export to PDF

Phase 3 (v1.2.0):
- Mobile app (React Native)
- Team collaboration
- Advanced analytics

Phase 4 (v2.0.0):
- Microservices architecture
- Machine learning for predictions
- Multi-language support
```

### 5.5 Support & Documentation

#### User Support

```
Support Channels:
- Email support
- FAQ page
- User guide
- Video tutorials

Response Time SLA:
- Critical: < 1 hour
- High: < 4 hours
- Medium: < 24 hours
- Low: < 3 days
```

#### Documentation Maintenance

```
Keep Updated:
- API documentation
- Installation guide
- User manual
- Developer guide
- Troubleshooting guide
- Changelog
```

---

## 📊 Timeline Project

### Gantt Chart

```
Week 1:
├─ Analisis (Days 1-2)        ████
├─ Desain (Days 3-5)          ███
└─ Setup (Days 5-7)           ██

Week 2:
├─ Development (Days 1-5)     █████████
├─ Testing (Days 4-6)         ███
└─ Deployment (Days 7)        █

Week 3:
├─ Production Monitoring      ███
├─ Bug Fixes                  ██
└─ Documentation              ██
```

### Deliverables

```
Phase 1 (Analisis):
✓ Requirements Document
✓ Use Cases
✓ DFD & Wireframes

Phase 2 (Desain):
✓ Architecture Design
✓ Database Schema
✓ API Specification
✓ UI Mockups

Phase 3 (Implementasi):
✓ Source Code
✓ Database Scripts
✓ Inline Documentation

Phase 4 (Pengujian):
✓ Test Report
✓ Bug Report
✓ Performance Report

Phase 5 (Pemeliharaan):
✓ Operations Manual
✓ Support Procedure
✓ Maintenance Plan
```

---

## ✅ Kesimpulan

ReminderKu AI dikembangkan menggunakan metodologi **Waterfall** yang terstruktur, dengan:

- ✅ **Clear Requirements**: Semua kebutuhan sudah ditentukan
- ✅ **Detailed Design**: Arsitektur dan desain sudah direncanakan
- ✅ **Quality Code**: Implementasi dengan standar coding
- ✅ **Comprehensive Testing**: Pengujian menyeluruh
- ✅ **Ongoing Support**: Dukungan dan maintenance berkelanjutan

Metodologi ini cocok untuk proyek dengan scope yang jelas dan requirement yang stabil seperti ReminderKu AI.

---

**Dokumen ini berlaku untuk Release v1.0.0**
Terakhir diupdate: 2024-06-09
