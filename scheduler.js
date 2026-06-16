/* ============================================================
   SCHEDULER & NOTIFIKASI — scheduler.js
   Bergantung pada: script.js (apiCall, showToast, formatDateTime)
   ============================================================ */

/* ============================================================
   ALARM SOUND (Web Audio API — tanpa file eksternal)
   ============================================================ */
function playAlarmSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const notes = [523, 659, 784, 659, 784, 1047]; // C5 E5 G5 E5 G5 C6
        notes.forEach((freq, i) => {
            const osc  = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = freq;
            osc.type = 'sine';
            const start = ctx.currentTime + i * 0.18;
            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.4, start + 0.05);
            gain.gain.linearRampToValueAtTime(0, start + 0.15);
            osc.start(start);
            osc.stop(start + 0.18);
        });
    } catch (e) {
        console.warn('Audio tidak tersedia:', e);
    }
}

/* ============================================================
   MINTA IZIN NOTIFIKASI BROWSER
   ============================================================ */
async function requestNotificationPermission() {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;
    const perm = await Notification.requestPermission();
    return perm === 'granted';
}

/* ============================================================
   TAMPILKAN NOTIFIKASI
   ============================================================ */
function showBrowserNotification(title, body, taskId) {
    if (Notification.permission !== 'granted') return;
    const notif = new Notification(title, {
        body,
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text y="52" font-size="52">⏰</text></svg>',
        tag:  `task-${taskId}`,
        requireInteraction: true
    });
    notif.onclick = () => {
        window.focus();
        window.location.href = `detail-tugas.html?id=${taskId}`;
        notif.close();
    };
}

/* ============================================================
   STORAGE JADWAL (localStorage)
   Key: "schedules" → array of { taskId, taskName, startDate,
        startTime, endTime, notes, notified }
   ============================================================ */
function getSchedules() {
    try { return JSON.parse(localStorage.getItem('rku_schedules') || '[]'); }
    catch { return []; }
}

function saveSchedules(arr) {
    localStorage.setItem('rku_schedules', JSON.stringify(arr));
}

function addSchedule(schedule) {
    const arr = getSchedules();
    schedule.id       = Date.now().toString();
    schedule.notified = false;
    arr.push(schedule);
    saveSchedules(arr);
    return schedule;
}

function deleteSchedule(id) {
    saveSchedules(getSchedules().filter(s => s.id !== id));
}

function markNotified(id) {
    const arr = getSchedules().map(s => s.id === id ? { ...s, notified: true } : s);
    saveSchedules(arr);
}

/* ============================================================
   INTERVAL CHECKER — cek setiap 30 detik
   ============================================================ */
let _checkerInterval = null;

function startScheduleChecker() {
    if (_checkerInterval) return;              // jangan dobel
    checkSchedulesNow();                        // langsung cek pertama
    _checkerInterval = setInterval(checkSchedulesNow, 30_000);
}

function checkSchedulesNow() {
    const now       = new Date();
    const schedules = getSchedules();
    let updated     = false;

    schedules.forEach(s => {
        if (s.notified) return;
        const scheduledDT = new Date(`${s.startDate}T${s.startTime}`);
        const diffMs      = scheduledDT - now;

        // Tepat waktu: dalam rentang -1 menit s/d +1 menit
        if (diffMs <= 60_000 && diffMs >= -60_000) {
            triggerAlarm(s);
            s.notified = true;
            updated = true;
        }
        // 15 menit sebelumnya: ingatkan
        else if (diffMs > 0 && diffMs <= 15 * 60_000 && !s.reminded15) {
            showReminderToast(s, 15);
            s.reminded15 = true;
            updated = true;
        }
    });

    if (updated) saveSchedules(schedules);
}

function triggerAlarm(schedule) {
    playAlarmSound();
    showBrowserNotification(
        `⏰ Waktunya mengerjakan: ${schedule.taskName}`,
        `Jadwal dimulai ${schedule.startTime} — ${schedule.endTime || 'selesai'}${schedule.notes ? '\n' + schedule.notes : ''}`,
        schedule.taskId
    );
    showAlarmPopup(schedule);
}

function showReminderToast(schedule, minutesBefore) {
    if (typeof showToast === 'function') {
        showToast(`⏰ ${minutesBefore} menit lagi: ${schedule.taskName}`, 'warning');
    }
}

/* ============================================================
   ALARM POPUP (tampil di halaman)
   ============================================================ */
function showAlarmPopup(schedule) {
    // Hapus popup lama jika ada
    document.getElementById('alarmPopup')?.remove();

    const popup = document.createElement('div');
    popup.id        = 'alarmPopup';
    popup.className = 'alarm-popup';
    popup.innerHTML = `
        <div class="alarm-popup-inner">
            <div class="alarm-icon">⏰</div>
            <h3>Waktunya Mengerjakan!</h3>
            <p class="alarm-task-name">${escapeHtmlLocal(schedule.taskName)}</p>
            <p class="alarm-time">${schedule.startTime} – ${schedule.endTime || '?'}</p>
            ${schedule.notes ? `<p class="alarm-notes">${escapeHtmlLocal(schedule.notes)}</p>` : ''}
            <div class="alarm-actions">
                <button class="btn-alarm-dismiss" onclick="dismissAlarm()">Oke, Siap!</button>
                <a href="detail-tugas.html?id=${schedule.taskId}" class="btn-alarm-goto">Lihat Tugas</a>
            </div>
        </div>
    `;
    document.body.appendChild(popup);
    // Animasi masuk
    requestAnimationFrame(() => popup.classList.add('visible'));
}

window.dismissAlarm = function () {
    const popup = document.getElementById('alarmPopup');
    if (popup) {
        popup.classList.remove('visible');
        setTimeout(() => popup.remove(), 300);
    }
};

function escapeHtmlLocal(str) {
    return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ============================================================
   MODAL — TAMBAH JADWAL
   ============================================================ */
function openAddScheduleModal(taskId, taskName, deadline) {
    document.getElementById('scheduleModal')?.remove();

    // Set minimum date = today
    const today = new Date().toISOString().split('T')[0];
    const maxDate = deadline ? deadline.split('T')[0] : '';

    const modal = document.createElement('div');
    modal.id        = 'scheduleModal';
    modal.className = 'modal schedule-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>📅 Atur Jadwal Pengerjaan</h2>
                <button class="close-btn" onclick="closeScheduleModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p class="schedule-task-label">📌 <strong>${escapeHtmlLocal(taskName)}</strong></p>
                <div class="form-group">
                    <label>Tanggal Pengerjaan</label>
                    <input type="date" id="schedStartDate" min="${today}" ${maxDate ? `max="${maxDate}"` : ''} required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Jam Mulai</label>
                        <input type="time" id="schedStartTime" required>
                    </div>
                    <div class="form-group">
                        <label>Jam Selesai (opsional)</label>
                        <input type="time" id="schedEndTime">
                    </div>
                </div>
                <div class="form-group">
                    <label>Catatan (opsional)</label>
                    <textarea id="schedNotes" placeholder="Misal: fokus di bagian bab 3..." rows="2"></textarea>
                </div>
                <p class="schedule-hint">💡 Notifikasi + alarm berbunyi saat jadwal dimulai dan 15 menit sebelumnya.</p>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeScheduleModal()">Batal</button>
                <button class="btn-primary" onclick="saveScheduleFromModal('${taskId}', '${escapeHtmlLocal(taskName)}')">Simpan Jadwal</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    requestNotificationPermission();
}

window.closeScheduleModal = function () {
    document.getElementById('scheduleModal')?.remove();
};

window.saveScheduleFromModal = function (taskId, taskName) {
    const startDate  = document.getElementById('schedStartDate').value;
    const startTime  = document.getElementById('schedStartTime').value;
    const endTime    = document.getElementById('schedEndTime').value;
    const notes      = document.getElementById('schedNotes').value.trim();

    if (!startDate || !startTime) {
        alert('Tanggal dan jam mulai harus diisi!');
        return;
    }
    const scheduledDT = new Date(`${startDate}T${startTime}`);
    if (scheduledDT < new Date()) {
        alert('Waktu jadwal tidak boleh di masa lalu!');
        return;
    }

    addSchedule({ taskId, taskName, startDate, startTime, endTime, notes });
    closeScheduleModal();
    if (typeof showToast === 'function') showToast('Jadwal berhasil disimpan! ⏰', 'success');
    renderScheduleList(taskId);   // refresh daftar jadwal di halaman detail
};

/* ============================================================
   RENDER DAFTAR JADWAL (di halaman detail tugas)
   ============================================================ */
function renderScheduleList(taskId) {
    const container = document.getElementById('scheduleListContainer');
    if (!container) return;

    const schedules = getSchedules().filter(s => s.taskId === taskId);

    if (schedules.length === 0) {
        container.innerHTML = '<p class="empty-schedule">Belum ada jadwal pengerjaan.</p>';
        return;
    }

    container.innerHTML = schedules.map(s => `
        <div class="schedule-item ${s.notified ? 'notified' : ''}">
            <div class="schedule-item-info">
                <span class="sched-date">📅 ${formatDateLocal(s.startDate)}</span>
                <span class="sched-time">🕐 ${s.startTime}${s.endTime ? ' – ' + s.endTime : ''}</span>
                ${s.notes ? `<span class="sched-notes">📝 ${escapeHtmlLocal(s.notes)}</span>` : ''}
                ${s.notified ? '<span class="sched-done">✅ Sudah diingatkan</span>' : ''}
            </div>
            <button class="btn-sched-delete" onclick="deleteScheduleItem('${s.id}', '${taskId}')">🗑</button>
        </div>
    `).join('');
}

window.deleteScheduleItem = function (id, taskId) {
    if (!confirm('Hapus jadwal ini?')) return;
    deleteSchedule(id);
    renderScheduleList(taskId);
    if (typeof showToast === 'function') showToast('Jadwal dihapus', 'success');
};

function formatDateLocal(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

/* ============================================================
   DASHBOARD — MINI JADWAL HARI INI
   ============================================================ */
function renderTodaySchedules() {
    const container = document.getElementById('todaySchedulesContainer');
    if (!container) return;

    const today     = new Date().toISOString().split('T')[0];
    const schedules = getSchedules().filter(s => s.startDate === today);

    if (schedules.length === 0) {
        container.innerHTML = '<p class="empty-schedule">Tidak ada jadwal hari ini.</p>';
        return;
    }

    container.innerHTML = schedules.map(s => `
        <div class="today-sched-item ${s.notified ? 'done' : ''}">
            <span class="ts-time">${s.startTime}</span>
            <span class="ts-name">${escapeHtmlLocal(s.taskName)}</span>
            ${s.notified ? '<span class="ts-badge">✅</span>' : '<span class="ts-badge pending">⏳</span>'}
        </div>
    `).join('');
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    startScheduleChecker();
    renderTodaySchedules();
});