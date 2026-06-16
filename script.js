/* ============================================================
   GLOBAL CONFIG
   Ganti BASE_URL jika backend berjalan di host/port berbeda
   ============================================================ */
const API_BASE_URL = 'http://localhost:3000/api';

/* ============================================================
   AUTH UTILITIES
   ============================================================ */
function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function checkAuthLogin() {
    const token = localStorage.getItem('token');
    const page = getCurrentPage();
    if (token && (page === 'login.html' || page === 'register.html')) {
        window.location.href = 'dashboard.html';
    }
}

function getCurrentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
}

/* ============================================================
   UI UTILITIES
   ============================================================ */
function showLoading(show = true) {
    const spinner = document.getElementById('loadingSpinner');
    if (!spinner) return;
    if (show) spinner.classList.remove('hidden');
    else       spinner.classList.add('hidden');
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

function showMessage(elementId, message, type = 'success') {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = message;
    el.className = `message show ${type}`;
    if (type !== 'error') {
        setTimeout(() => el.classList.remove('show'), 3000);
    }
}

function showError(fieldId, message) {
    const el = document.getElementById(fieldId);
    if (el) el.textContent = message;
}

function clearError(fieldId) {
    const el = document.getElementById(fieldId);
    if (el) el.textContent = '';
}

/* ============================================================
   FORMAT HELPERS
   ============================================================ */
function formatDate(dateString) {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function formatDateTime(dateString) {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function getDaysUntilDeadline(deadline) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadlineDate = new Date(deadline);
    deadlineDate.setHours(0, 0, 0, 0);
    return Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24));
}

// FIX: regex validateEmail yang benar (sebelumnya pakai \\\\s yang salah)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/* ============================================================
   API CALL — dipakai oleh semua halaman kecuali auth.js
   ============================================================ */
async function apiCall(endpoint, method = 'GET', data = null) {
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const options = { method, headers };
    if (data) options.body = JSON.stringify(data);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
        // Token expired / invalid → redirect ke login
        if (response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('userId');
            window.location.href = 'login.html';
        }
        throw new Error(result.message || 'Terjadi kesalahan');
    }

    return result;
}

/* ============================================================
   USER INFO & PROFIL
   ============================================================ */
async function loadUserInfo() {
    try {
        const response = await apiCall('/users/profile');
        if (response.success && response.data) {
            const el = document.getElementById('userName');
            if (el) el.textContent = response.data.nama;
            // Simpan nama ke localStorage biar dashboard bisa pakai offline
            localStorage.setItem('userName', response.data.nama);
            return response.data;
        }
    } catch (error) {
        // Kalau gagal, coba pakai yang tersimpan di localStorage
        const saved = localStorage.getItem('userName');
        if (saved) {
            const el = document.getElementById('userName');
            if (el) el.textContent = saved;
        }
        console.error('Error loading user info:', error);
    }
}

async function loadProfile() {
    const modal = document.getElementById('profileModal');
    if (!modal) {
        showToast('Profil tidak tersedia di halaman ini', 'error');
        return;
    }
    try {
        showLoading(true);
        const response = await apiCall('/users/profile');
        if (response.success && response.data) {
            const d = response.data;
            const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
            set('profileNama',       d.nama || '-');
            set('profileEmail',      d.email || '-');
            set('profileTotalTasks', d.totalTasks || 0);
            set('profileJoinDate',   formatDate(d.created_at));
            modal.classList.remove('hidden');
        }
    } catch (error) {
        showToast('Gagal memuat profil: ' + (error.message || ''), 'error');
    } finally {
        showLoading(false);
    }
}

function closeProfile() {
    const modal = document.getElementById('profileModal');
    if (modal) modal.classList.add('hidden');
}

function closeProfile() {
    const modal = document.getElementById('profileModal');
    if (modal) modal.classList.add('hidden');
}

/* ============================================================
   LOGOUT
   ============================================================ */
function logout() {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('userName');
        window.location.href = 'login.html';
    }
}

/* ============================================================
   PAGE INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const page = getCurrentPage();
    const protectedPages = ['dashboard.html', 'tambah-tugas.html', 'detail-tugas.html', 'riwayat-ai.html'];

    if (protectedPages.includes(page)) {
        if (!checkAuth()) return; // checkAuth sudah redirect kalau tidak ada token
        loadUserInfo();
    }

    checkAuthLogin();
});
