/* ============================================================
   CHATBOT.JS — Konsultasi AI
   Bergantung pada script.js (harus diload lebih dulu)
   ============================================================ */

let chatHistory = []; // simpan riwayat percakapan sesi ini

/* ── Kirim Pesan ──────────────────────────────────────────── */
async function sendMessage() {
    const input   = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    // Tampilkan pesan user
    appendBubble(message, 'user');
    input.value = '';
    autoResize(input);

    // Simpan ke history
    chatHistory.push({ role: 'user', content: message });

    // Tampilkan typing indicator
    const typingId = showTyping();

    // Disable tombol kirim
    const btn = document.getElementById('sendBtn');
    btn.disabled = true;

    try {
        const response = await apiCall('/ai/chat', 'POST', {
            message,
            history: chatHistory.slice(-10) // kirim 10 pesan terakhir sebagai konteks
        });

        removeTyping(typingId);

        if (response && response.success && response.data) {
            const reply = response.data.reply;
            appendBubble(reply, 'ai');
            chatHistory.push({ role: 'assistant', content: reply });
        } else {
            appendBubble('Maaf, terjadi kesalahan. Coba lagi.', 'ai', true);
        }
    } catch (error) {
        removeTyping(typingId);
        appendBubble('❌ Gagal menghubungi AI: ' + (error.message || 'Unknown error'), 'ai', true);
        console.error('Chat error:', error);
    } finally {
        btn.disabled = false;
        input.focus();
    }
}

/* ── Render Bubble ────────────────────────────────────────── */
function appendBubble(text, role, isError = false) {
    const container = document.getElementById('chatMessages');
    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    const avatar = role === 'ai' ? '🤖' : '👤';
    const contentHtml = formatChatText(text);

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${role}`;
    bubble.innerHTML = `
        <div class="bubble-avatar">${avatar}</div>
        <div>
            <div class="bubble-content ${isError ? 'error' : ''}">${contentHtml}</div>
            <div class="bubble-time">${now}</div>
        </div>
    `;

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
}

/* ── Format teks AI (newline → <br>, bold **teks**) ──────── */
function formatChatText(text) {
    if (!text) return '';
    // Escape HTML dulu
    const div = document.createElement('div');
    div.textContent = text;
    let escaped = div.innerHTML;

    // **teks** → <strong>teks</strong>
    escaped = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Baris baru → <br>
    escaped = escaped.replace(/\n/g, '<br>');

    return escaped;
}

/* ── Typing Indicator ─────────────────────────────────────── */
function showTyping() {
    const container = document.getElementById('chatMessages');
    const id = 'typing-' + Date.now();
    const el = document.createElement('div');
    el.className = 'chat-bubble ai typing-indicator';
    el.id = id;
    el.innerHTML = `
        <div class="bubble-avatar">🤖</div>
        <div class="bubble-content">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
    return id;
}

function removeTyping(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

/* ── Keyboard Handler ─────────────────────────────────────── */
function handleChatKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

/* ── Auto resize textarea ─────────────────────────────────── */
function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
}

/* ── Clear Chat ───────────────────────────────────────────── */
function clearChat() {
    if (!confirm('Hapus semua riwayat chat sesi ini?')) return;
    chatHistory = [];
    const container = document.getElementById('chatMessages');
    container.innerHTML = `
        <div class="chat-bubble ai">
            <div class="bubble-avatar">🤖</div>
            <div class="bubble-content">
                <p>Chat dibersihkan. Ada yang bisa saya bantu?</p>
            </div>
        </div>
    `;
}
