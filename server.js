const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const path    = require('path');

dotenv.config();

const app = express();

// ============================================================
// PENTING: CORS harus dipasang SEBELUM semua route
// ============================================================
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// ============================================================
// ROUTES
// ============================================================
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const aiRoutes   = require('./routes/ai');
const userRoutes = require('./routes/users');

app.use('/api/auth',  authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/ai',    aiRoutes);
app.use('/api/users', userRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server berjalan', timestamp: new Date() });
});

// Root → frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ============================================================
// ERROR HANDLING
// ============================================================
app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err);
    res.status(500).json({ success: false, message: err.message || 'Internal server error' });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route tidak ditemukan: ${req.method} ${req.path}` });
});

// ============================================================
// START
// ============================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server berjalan di http://localhost:${PORT}`);
    console.log(`📦 Database: Supabase`);
});

module.exports = app;
