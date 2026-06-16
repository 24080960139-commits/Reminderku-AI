/* ============================================================
   TASK MANAGEMENT — task.js
   CATATAN: File ini bergantung pada script.js (harus diload lebih dulu)
   script.js menyediakan: apiCall(), showLoading(), showToast(),
   showMessage(), showError(), clearError(), formatDate(),
   formatDateTime(), getDaysUntilDeadline(), escapeHtml()
   ============================================================ */

/* ============================================================
   TAMBAH TUGAS
   ============================================================ */
const taskForm = document.getElementById('taskForm');
if (taskForm) {
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const namaTugas  = document.getElementById('namaTugas').value.trim();
        const mataKuliah = document.getElementById('mataKuliah').value.trim();
        const deskripsi  = document.getElementById('deskripsi').value.trim();
        const deadline   = document.getElementById('deadline').value;
        const kesulitan  = document.getElementById('kesulitan').value;

        ['namaTugasError','mataKuliahError','deadlineError','kesulitanError'].forEach(clearError);

        let hasError = false;

        if (!namaTugas) {
            showError('namaTugasError', 'Nama tugas harus diisi');
            hasError = true;
        }
        if (!mataKuliah) {
            showError('mataKuliahError', 'Mata kuliah harus diisi');
            hasError = true;
        }
        if (!deadline) {
            showError('deadlineError', 'Deadline harus diisi');
            hasError = true;
        } else {
            const sel   = new Date(deadline);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            sel.setHours(0, 0, 0, 0);
            if (sel < today) {
                showError('deadlineError', 'Deadline tidak boleh kurang dari hari ini');
                hasError = true;
            }
        }
        if (!kesulitan) {
            showError('kesulitanError', 'Tingkat kesulitan harus dipilih');
            hasError = true;
        }

        if (hasError) return;

        try {
            showLoading(true);

            // FIX: pakai /tasks bukan '/tasks' tanpa /api — API_BASE_URL sudah ada /api
            const response = await apiCall('/tasks', 'POST', {
                nama_tugas: namaTugas,
                mata_kuliah: mataKuliah,
                deskripsi,
                deadline,
                kesulitan
            });

            if (response.success) {
                showMessage('message', 'Tugas berhasil ditambahkan!', 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 1500);
            }
        } catch (error) {
            showMessage('message', error.message || 'Gagal menambahkan tugas', 'error');
            console.error('Add task error:', error);
        } finally {
            showLoading(false);
        }
    });
}

/* ============================================================
   DASHBOARD — LOAD TASKS
   ============================================================ */
async function loadTasks() {
    try {
        // FIX: endpoint /tasks (bukan '/api/tasks', karena API_BASE_URL sudah punya /api)
        const response = await apiCall('/tasks');

        if (response.success && response.data) {
            const tasks = response.data;

            // Statistik
            const totalEl     = document.getElementById('totalTasks');
            const completedEl = document.getElementById('completedTasks');
            const pendingEl   = document.getElementById('pendingTasks');
            const deadlineEl  = document.getElementById('nearestDeadline');

            if (totalEl)     totalEl.textContent     = tasks.length;

            const completedCount = tasks.filter(t => t.status === 'Selesai').length;
            const pendingCount   = tasks.filter(t => t.status !== 'Selesai').length;

            if (completedEl) completedEl.textContent = completedCount;
            if (pendingEl)   pendingEl.textContent   = pendingCount;

            if (deadlineEl) {
                const activeTasks = tasks.filter(t => t.status !== 'Selesai' && t.deadline);
                if (activeTasks.length > 0) {
                    const nearest = activeTasks.reduce((prev, curr) =>
                        new Date(prev.deadline) < new Date(curr.deadline) ? prev : curr
                    );
                    const days = getDaysUntilDeadline(nearest.deadline);
                    deadlineEl.textContent = days > 0 ? `${days} hari` : (days === 0 ? 'Hari ini' : 'Terlewat');
                } else {
                    deadlineEl.textContent = '-';
                }
            }

            renderTasks(tasks);
        }
    } catch (error) {
        console.error('Error loading tasks:', error);
        showToast('Gagal memuat daftar tugas', 'error');
    }
}

/* ============================================================
   RENDER TASKS
   ============================================================ */
function renderTasks(tasks) {
    const container = document.getElementById('tasksContainer');
    if (!container) return;

    if (!tasks || tasks.length === 0) {
        container.innerHTML = '<p class="empty-message">Belum ada tugas. Mulai dengan menambahkan tugas baru!</p>';
        return;
    }

    container.innerHTML = tasks.map(task => `
        <div class="task-item" onclick="goToTaskDetail('${task.id}')">
            <div class="task-header">
                <p class="task-name">${escapeHtml(task.nama_tugas)}</p>
                <span class="status-badge ${task.status === 'Selesai' ? 'completed' : 'pending'}">
                    ${escapeHtml(task.status)}
                </span>
            </div>
            <div class="task-meta">
                <div class="meta-item">📚 ${escapeHtml(task.mata_kuliah)}</div>
                <div class="meta-item">📅 ${formatDate(task.deadline)}</div>
                <div class="meta-item">⚡ ${escapeHtml(task.kesulitan)}</div>
            </div>
        </div>
    `).join('');
}

/* ============================================================
   NAVIGASI KE DETAIL
   ============================================================ */
function goToTaskDetail(taskId) {
    window.location.href = `detail-tugas.html?id=${taskId}`;
}

/* ============================================================
   DETAIL TUGAS
   ============================================================ */
async function loadTaskDetail() {
    const params = new URLSearchParams(window.location.search);
    const taskId = params.get('id');

    if (!taskId) {
        window.location.href = 'dashboard.html';
        return;
    }

    try {
        const response = await apiCall(`/tasks/${taskId}`);

        if (response.success && response.data) {
            const task = response.data;

            document.getElementById('taskName').textContent       = task.nama_tugas;
            document.getElementById('taskMataKuliah').textContent = task.mata_kuliah;
            document.getElementById('taskDeskripsi').textContent  = task.deskripsi || '-';
            document.getElementById('taskDeadline').textContent   = formatDate(task.deadline);
            document.getElementById('taskKesulitan').textContent  = task.kesulitan;
            document.getElementById('taskStatusText').textContent = task.status;
            document.getElementById('taskCreated').textContent    = formatDateTime(task.created_at);

            const statusBadge = document.getElementById('taskStatus');
            if (statusBadge) {
                statusBadge.textContent = task.status;
                statusBadge.className = `status-badge ${task.status === 'Selesai' ? 'completed' : 'pending'}`;
            }

            window.currentTask = task;

            const completeBtn = document.getElementById('completeBtn');
            if (completeBtn && task.status === 'Selesai') {
                completeBtn.style.display = 'none';
            }
        }
    } catch (error) {
        showToast('Gagal memuat detail tugas', 'error');
        console.error('Error loading task detail:', error);
        setTimeout(() => { window.location.href = 'dashboard.html'; }, 2000);
    }
}

/* ============================================================
   EDIT TASK
   ============================================================ */
function editTask() {
    if (!window.currentTask) return;
    const task = window.currentTask;

    document.getElementById('editNamaTugas').value  = task.nama_tugas;
    document.getElementById('editMataKuliah').value = task.mata_kuliah;
    document.getElementById('editDeskripsi').value  = task.deskripsi || '';
    // deadline dari DB bisa berupa ISO string, ambil bagian tanggal saja
    document.getElementById('editDeadline').value   = task.deadline ? task.deadline.split('T')[0] : '';
    document.getElementById('editKesulitan').value  = task.kesulitan;

    document.getElementById('editModal').classList.remove('hidden');

    const editForm = document.getElementById('editForm');
    editForm.onsubmit = async (e) => {
        e.preventDefault();
        try {
            showLoading(true);
            const response = await apiCall(`/tasks/${task.id}`, 'PUT', {
                nama_tugas:  document.getElementById('editNamaTugas').value,
                mata_kuliah: document.getElementById('editMataKuliah').value,
                deskripsi:   document.getElementById('editDeskripsi').value,
                deadline:    document.getElementById('editDeadline').value,
                kesulitan:   document.getElementById('editKesulitan').value
            });
            if (response.success) {
                showToast('Tugas berhasil diupdate', 'success');
                closeEditModal();
                loadTaskDetail();
            }
        } catch (error) {
            showToast(error.message || 'Gagal mengupdate tugas', 'error');
        } finally {
            showLoading(false);
        }
    };
}

function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
}

/* ============================================================
   COMPLETE TASK
   ============================================================ */
async function completeTask() {
    if (!window.currentTask) return;
    if (!confirm('Tandai tugas ini sebagai selesai?')) return;

    try {
        showLoading(true);
        const response = await apiCall(`/tasks/${window.currentTask.id}/complete`, 'PUT');
        if (response.success) {
            showToast('Tugas berhasil ditandai selesai', 'success');
            setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
        }
    } catch (error) {
        showToast(error.message || 'Gagal mengupdate tugas', 'error');
    } finally {
        showLoading(false);
    }
}

/* ============================================================
   DELETE TASK
   ============================================================ */
async function deleteTask() {
    if (!window.currentTask) return;
    if (!confirm('Apakah Anda yakin ingin menghapus tugas ini?')) return;

    try {
        showLoading(true);
        const response = await apiCall(`/tasks/${window.currentTask.id}`, 'DELETE');
        if (response.success) {
            showToast('Tugas berhasil dihapus', 'success');
            setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
        }
    } catch (error) {
        showToast(error.message || 'Gagal menghapus tugas', 'error');
    } finally {
        showLoading(false);
    }
}

/* ============================================================
   INIT PER HALAMAN
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const page = getCurrentPage();
    if (page === 'dashboard.html')    loadTasks();
    else if (page === 'detail-tugas.html') loadTaskDetail();
});
