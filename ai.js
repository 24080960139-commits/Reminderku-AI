/* ============================================================
   AI.JS — Rekomendasi AI & Riwayat
   Bergantung pada script.js (harus diload lebih dulu)
   ============================================================ */

/* ============================================================
   GENERATE AI RECOMMENDATION
   ============================================================ */
async function generateAIRecommendation() {
    if (!window.currentTask) {
        showToast('Data tugas belum dimuat', 'error');
        return;
    }

    const task = window.currentTask;

    try {
        showLoading(true);

        const prompt = `Anda adalah asisten manajemen waktu mahasiswa. Berdasarkan data tugas berikut, tentukan prioritas tugas, buat jadwal pengerjaan harian hingga deadline, dan berikan tips produktivitas.

Data Tugas:
- Nama: ${task.nama_tugas}
- Mata Kuliah: ${task.mata_kuliah}
- Deskripsi: ${task.deskripsi || 'Tidak ada deskripsi'}
- Deadline: ${formatDate(task.deadline)}
- Tingkat Kesulitan: ${task.kesulitan}
- Hari Tersisa: ${getDaysUntilDeadline(task.deadline)} hari

Format Output:
1. PRIORITAS: [tinggi/sedang/rendah]
2. JADWAL PENGERJAAN: [rencana hari per hari]
3. ESTIMASI WAKTU: [berapa jam per hari]
4. TIPS PRODUKTIVITAS: [3-5 tips]`;

        // FIX: endpoint /ai/recommend (pakai API_BASE_URL dari script.js yang sudah ada /api)
        const response = await apiCall('/ai/recommend', 'POST', {
            taskId: task.id,
            prompt
        });

        if (response.success && response.data) {
            const resultEl    = document.getElementById('aiResult');
            const containerEl = document.getElementById('aiResultContainer');

            if (resultEl)    resultEl.textContent = response.data.hasil_rekomendasi;
            if (containerEl) containerEl.classList.remove('hidden');

            setTimeout(() => {
                if (containerEl) containerEl.scrollIntoView({ behavior: 'smooth' });
            }, 300);

            showToast('Rekomendasi AI berhasil dibuat', 'success');
        }
    } catch (error) {
        showToast(error.message || 'Gagal membuat rekomendasi AI', 'error');
        console.error('AI recommendation error:', error);
    } finally {
        showLoading(false);
    }
}

/* ============================================================
   LOAD AI RECOMMENDATIONS (untuk dashboard — 3 terbaru)
   ============================================================ */
async function loadAIRecommendations() {
    try {
        const response = await apiCall('/ai/recommendations');
        if (response.success && response.data) {
            renderAIRecommendations(response.data);
        }
    } catch (error) {
        console.error('Error loading AI recommendations:', error);
    }
}

function renderAIRecommendations(recommendations) {
    const container = document.getElementById('aiRecommendationsContainer');
    if (!container) return;

    if (!recommendations || recommendations.length === 0) {
        container.innerHTML = '<p class="empty-message">Belum ada rekomendasi AI.</p>';
        return;
    }

    container.innerHTML = recommendations.slice(0, 3).map(rec => `
        <div class="recommendation-item" onclick="viewDetailRecommendation('${rec.id}')">
            <div class="recommendation-header">
                <p class="task-name">${escapeHtml(rec.task_name || 'Tugas tanpa nama')}</p>
            </div>
            <p style="font-size: 13px; color: var(--text-secondary);">
                ${formatDateTime(rec.created_at)}
            </p>
        </div>
    `).join('');
}

/* ============================================================
   LOAD HISTORY PAGE (riwayat-ai.html)
   ============================================================ */
async function loadHistoryPage() {
    try {
        showLoading(true);
        const response = await apiCall('/ai/recommendations');
        if (response.success && response.data) {
            renderHistoryList(response.data);
        }
    } catch (error) {
        showToast('Gagal memuat riwayat', 'error');
        console.error('Error loading history:', error);
    } finally {
        showLoading(false);
    }
}

function renderHistoryList(recommendations) {
    const container = document.getElementById('historyContainer');
    if (!container) return;

    if (!recommendations || recommendations.length === 0) {
        container.innerHTML = '<p class="empty-message">Belum ada riwayat rekomendasi AI.</p>';
        return;
    }

    container.innerHTML = recommendations.map(rec => `
        <div class="history-item" onclick="viewDetailRecommendation('${rec.id}')">
            <p class="history-title">${escapeHtml(rec.task_name || 'Tugas tanpa nama')}</p>
            <p class="history-date">${formatDateTime(rec.created_at)}</p>
        </div>
    `).join('');
}

/* ============================================================
   VIEW DETAIL RECOMMENDATION
   FIX: sebelumnya tidak await, campur .then() & try/catch
   ============================================================ */
async function viewDetailRecommendation(recommendationId) {
    window.currentRecommendationId = recommendationId;

    try {
        showLoading(true);

        const res = await apiCall(`/ai/recommendations/${recommendationId}`);

        if (res.success && res.data) {
            const contentEl = document.getElementById('detailContent');
            const titleEl   = document.getElementById('detailTitle');
            const modalEl   = document.getElementById('detailModal');

            if (contentEl) contentEl.textContent = res.data.hasil_ai;
            if (titleEl)   titleEl.textContent   = `Rekomendasi untuk ${res.data.task_name}`;
            if (modalEl)   modalEl.classList.remove('hidden');
        }
    } catch (error) {
        showToast('Gagal memuat detail rekomendasi', 'error');
        console.error('View detail error:', error);
    } finally {
        showLoading(false);
    }
}

function closeDetailModal() {
    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.add('hidden');
}

/* ============================================================
   DELETE RECOMMENDATION
   ============================================================ */
async function deleteHistory() {
    if (!window.currentRecommendationId) return;
    if (!confirm('Apakah Anda yakin ingin menghapus riwayat ini?')) return;

    try {
        showLoading(true);
        const response = await apiCall(`/ai/recommendations/${window.currentRecommendationId}`, 'DELETE');
        if (response.success) {
            showToast('Riwayat berhasil dihapus', 'success');
            closeDetailModal();
            loadHistoryPage();
        }
    } catch (error) {
        showToast(error.message || 'Gagal menghapus riwayat', 'error');
    } finally {
        showLoading(false);
    }
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const page = getCurrentPage();
    if (page === 'dashboard.html')   loadAIRecommendations();
    else if (page === 'riwayat-ai.html') loadHistoryPage();
});
