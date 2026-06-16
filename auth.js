/* ============================================================
   AUTH.JS — Register & Login
   
   CATATAN: File ini diload TANPA script.js karena halaman auth
   (login.html, register.html) tidak butuh fitur dashboard.
   Semua helper function didefinisikan di sini sendiri.
   ============================================================ */

const AUTH_API_URL = 'http://localhost:3000/api';

/* ============================================================
   HELPERS (lokal, tidak bentrok dengan script.js)
   ============================================================ */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showError(fieldId, message) {
    const el = document.getElementById(fieldId);
    if (el) { el.textContent = message; el.style.color = '#e53e3e'; }
}

function clearError(fieldId) {
    const el = document.getElementById(fieldId);
    if (el) el.textContent = '';
}

function showMessage(elementId, message, type) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
        el.style.color      = type === 'success' ? '#38a169' : '#e53e3e';
        el.style.fontWeight = '600';
        el.style.marginTop  = '12px';
        el.style.display    = 'block';
    } else {
        alert(message);
    }
}

function showLoading(isLoading) {
    const spinner = document.getElementById('loadingSpinner');
    const btn     = document.querySelector('button[type="submit"]');
    if (spinner) {
        if (isLoading) spinner.classList.remove('hidden');
        else           spinner.classList.add('hidden');
    }
    if (btn) {
        btn.disabled    = isLoading;
        btn.textContent = isLoading
            ? 'Memproses...'
            : (btn.dataset.originalText || btn.textContent);
    }
}

async function authApiCall(endpoint, data) {
    const response = await fetch(`${AUTH_API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Terjadi kesalahan');
    return result;
}

/* ============================================================
   SIMPAN TEKS ASLI TOMBOL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('button[type="submit"]');
    if (btn) btn.dataset.originalText = btn.textContent;

    // Kalau sudah login, redirect ke dashboard
    const token = localStorage.getItem('token');
    const page  = window.location.pathname.split('/').pop();
    if (token && (page === 'login.html' || page === 'register.html')) {
        window.location.href = 'dashboard.html';
    }
});

/* ============================================================
   REGISTER
   ============================================================ */
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nama            = document.getElementById('nama').value.trim();
        const email           = document.getElementById('email').value.trim();
        const password        = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Reset errors
        ['namaError','emailError','passwordError','confirmPasswordError'].forEach(clearError);

        let hasError = false;

        if (!nama) {
            showError('namaError', 'Nama lengkap harus diisi');
            hasError = true;
        }
        if (!email) {
            showError('emailError', 'Email harus diisi');
            hasError = true;
        } else if (!validateEmail(email)) {
            showError('emailError', 'Format email tidak valid');
            hasError = true;
        }
        if (!password) {
            showError('passwordError', 'Password harus diisi');
            hasError = true;
        } else if (password.length < 8) {
            showError('passwordError', 'Password minimal 8 karakter');
            hasError = true;
        }
        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Konfirmasi password tidak sesuai');
            hasError = true;
        }

        if (hasError) return;

        try {
            showLoading(true);

            const response = await authApiCall('/auth/register', { nama, email, password });

            if (response.success) {
                showMessage('message', '✅ Pendaftaran berhasil! Mengalihkan ke halaman login...', 'success');
                setTimeout(() => { window.location.href = 'login.html'; }, 2000);
            }
        } catch (error) {
            showMessage('message', error.message || 'Pendaftaran gagal', 'error');
            console.error('Register error:', error);
        } finally {
            showLoading(false);
        }
    });
}

/* ============================================================
   LOGIN
   ============================================================ */
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email    = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        ['emailError','passwordError'].forEach(clearError);

        let hasError = false;

        if (!email) {
            showError('emailError', 'Email harus diisi');
            hasError = true;
        } else if (!validateEmail(email)) {
            showError('emailError', 'Format email tidak valid');
            hasError = true;
        }
        if (!password) {
            showError('passwordError', 'Password harus diisi');
            hasError = true;
        }

        if (hasError) return;

        try {
            showLoading(true);

            const response = await authApiCall('/auth/login', { email, password });

            if (response.success) {
                // Simpan token & data user
                localStorage.setItem('token',    response.data.token);
                localStorage.setItem('userId',   response.data.userId);
                localStorage.setItem('userName', response.data.nama || '');

                showMessage('message', '✅ Login berhasil! Mengalihkan ke dashboard...', 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
            }
        } catch (error) {
            showMessage('message', error.message || 'Login gagal', 'error');
            console.error('Login error:', error);
        } finally {
            showLoading(false);
        }
    });
}
