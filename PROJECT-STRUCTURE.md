# 🎓 ReminderKu AI - Complete Application Structure

Aplikasi web lengkap untuk manajemen tugas mahasiswa dengan AI.

## 📋 Project Files Overview

### 🌐 Frontend Files (Root Level)

#### HTML Pages (7 files)
1. **index.html** - Landing page utama
   - Hero section
   - Fitur showcase
   - Call-to-action

2. **login.html** - Halaman login
   - Email & password form
   - Validation messages
   - Link ke register

3. **register.html** - Halaman registrasi
   - Nama, email, password input
   - Form validation
   - Link ke login

4. **dashboard.html** - Dashboard utama
   - Statistics cards
   - Task list
   - Recent AI recommendations
   - Profile modal

5. **tambah-tugas.html** - Form tambah tugas
   - Task details input
   - Deadline picker
   - Difficulty selector

6. **detail-tugas.html** - Detail halaman tugas
   - Task information
   - AI recommendation generation
   - Edit/delete options
   - Status management

7. **riwayat-ai.html** - Riwayat rekomendasi
   - List of AI recommendations
   - Detail modal
   - Delete option

---

### 🎨 CSS Files (/css)

1. **style.css** (~700 lines)
   - Global styles
   - Color variables
   - Buttons, forms, components
   - Auth pages styling
   - Hero section
   - Responsive design

2. **dashboard.css** (~600 lines)
   - Sidebar styling
   - Main content layout
   - Dashboard cards
   - Task items
   - Modal styles
   - Responsive dashboard

---

### ⚙️ JavaScript Files (/js)

1. **script.js** (~250 lines)
   - Global configuration
   - Utility functions
   - API wrapper
   - Auth check
   - Format functions
   - Notification system

2. **auth.js** (~150 lines)
   - Register form handling
   - Login form handling
   - Form validation
   - Error messages

3. **task.js** (~300 lines)
   - Load tasks function
   - Create task handler
   - Task rendering
   - Edit/delete functions
   - Task detail loading
   - Task status management

4. **ai.js** (~200 lines)
   - Generate recommendation
   - Load recommendations
   - History page loading
   - Delete recommendation
   - Detail modal handling

---

### 🔧 Backend Files (/backend)

#### Main Server
- **server.js** (~60 lines)
  - Express app setup
  - Middleware configuration
  - Route registration
  - Error handling

#### Configuration (/config)
- **config.js** (~20 lines) - DB, JWT, Groq config
- **middleware.js** (~20 lines) - JWT verification middleware

#### Routes (/routes)
- **auth.js** (~10 lines) - Register & login routes
- **tasks.js** (~15 lines) - Task CRUD routes
- **ai.js** (~15 lines) - AI recommendation routes
- **users.js** (~10 lines) - User profile routes

#### Controllers (/controllers)
- **authController.js** (~120 lines)
  - Register logic
  - Login logic
  - Password hashing
  - JWT token generation

- **taskController.js** (~200 lines)
  - Get all tasks
  - Get single task
  - Create task
  - Update task
  - Complete task
  - Delete task

- **aiController.js** (~150 lines)
  - Generate recommendation
  - Get recommendations
  - Get single recommendation
  - Delete recommendation
  - Groq API integration
  - Mock fallback

- **userController.js** (~80 lines)
  - Get user profile
  - Update profile
  - Get task statistics

#### Configuration Files
- **.env** - Environment variables (gitignored)
- **.env.example** - Environment template
- **package.json** - Dependencies & scripts

---

### 💾 Database Files (/database)

- **reminderku.sql** (~120 lines)
  - Database schema
  - 3 tables: users, tasks, ai_recommendations
  - Relationships & indexes
  - Sample data

---

### 📚 Documentation (/docs)

1. **README.md** (~400 lines)
   - Project overview
   - Features list
   - Tech stack
   - Installation guide
   - Usage guide
   - Troubleshooting
   - Future roadmap

2. **DOKUMENTASI.md** (~800 lines)
   - Technical documentation
   - Architecture details
   - Database schema explanation
   - API documentation
   - Authentication flow
   - AI integration
   - Error handling
   - Performance optimization

3. **WATERFALL.md** (~600 lines)
   - Waterfall methodology
   - 5 phases explanation
   - Requirements analysis
   - System design
   - Implementation roadmap
   - Testing plan
   - Maintenance procedures

---

### 📄 Project Root Files

- **.gitignore** - Git ignore rules
- **package.json** - Project metadata & scripts
- **SETUP.md** - Quick setup guide
- **PROJECT-STRUCTURE.md** - This file

---

## 📊 File Statistics

```
Total HTML Files:      7 files
Total CSS Files:       2 files
Total JS Files:        4 files
Total Backend Files:  17 files
Total Database Files:  1 file
Total Docs Files:      3 files

Total Lines of Code (estimated):
- Frontend: ~2500 lines
- Backend: ~600 lines
- Database: ~120 lines
- Docs: ~1800 lines
- Total: ~5000 lines

Total Files: ~35 files
Total Size: ~500 KB (without node_modules)
```

---

## 🔄 Data Flow

### User Registration & Login
```
register.html
    ↓
auth.js (validation)
    ↓
script.js (API call)
    ↓
backend/authController.js
    ↓
MySQL users table
```

### Task Management
```
tambah-tugas.html / detail-tugas.html
    ↓
task.js (validation & API)
    ↓
backend/taskController.js
    ↓
MySQL tasks table
```

### AI Recommendations
```
detail-tugas.html
    ↓
ai.js (generate request)
    ↓
backend/aiController.js
    ↓
Groq API (or fallback)
    ↓
MySQL ai_recommendations table
```

---

## 🎯 Key Features in Files

### Authentication
- **Files**: login.html, register.html, auth.js, authController.js
- **Database**: users table
- **Security**: bcryptjs hashing, JWT tokens

### Task Management
- **Files**: tambah-tugas.html, detail-tugas.html, task.js, taskController.js
- **Database**: tasks table
- **Features**: CRUD operations, status tracking

### AI Integration
- **Files**: detail-tugas.html, ai.js, aiController.js
- **Database**: ai_recommendations table
- **Service**: Groq API with fallback

### Dashboard
- **Files**: dashboard.html, script.js, task.js, ai.js
- **Features**: Statistics, task list, AI history

### Profile & Settings
- **Files**: dashboard.html (modal), script.js, userController.js
- **Features**: View profile, edit info

---

## 🚀 Getting Started

1. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Setup Database**
   ```bash
   mysql -u root -p < database/reminderku.sql
   ```

3. **Open Frontend**
   - Navigate to http://localhost:3000
   - Or use Live Server on index.html

4. **Test Features**
   - Register new user
   - Add tasks
   - Generate AI recommendations
   - View dashboard

---

## 📖 Documentation References

For more details, see:
- **Installation**: SETUP.md
- **API Details**: docs/DOKUMENTASI.md
- **Development Process**: docs/WATERFALL.md
- **User Guide**: docs/README.md

---

**ReminderKu AI - Built with care for student productivity 🎓**
