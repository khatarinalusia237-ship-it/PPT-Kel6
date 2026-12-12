// ==========================================================================
// DEMO B: AUTENTIKASI (401) VS OTORISASI (403) — SLIDE 5
// ==========================================================================

window.AuthDemo = (function () {
  const accounts = {
    khatarina: { name: 'Khatarina', role: 'mahasiswa', perms: ['profil', 'tagihan_saya'] },
    arya: { name: 'Arya', role: 'mahasiswa', perms: ['profil', 'tagihan_saya'] },
    admin: { name: 'Admin Kampus', role: 'admin', perms: ['profil', 'tagihan_saya', 'panel_admin'] }
  };

  let currentUser = null;

  function getTemplate() {
    return `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;">
        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.2);border-radius:12px;padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <strong style="color:#e63950;font-size:0.86rem;">Tahap 1: Autentikasi (AuthN)</strong>
            <span id="auth-status" class="badge">Belum Login</span>
          </div>
          <p style="font-size:0.78rem;color:#94a3b8;margin-bottom:10px;">Analogi HP: masukkan PIN/login untuk membuktikan identitas ("Kamu itu siapa?").</p>
          <select id="auth-account" class="demo-select" style="margin-bottom:10px;">
            <option value="khatarina">Khatarina (Role: mahasiswa)</option>
            <option value="arya">Arya (Role: mahasiswa)</option>
            <option value="admin">Admin Kampus (Role: admin)</option>
          </select>
          <div style="display:flex;gap:8px;">
            <button type="button" id="auth-login-ok" class="demo-btn demo-btn-primary" style="flex:1;">Login PIN Benar</button>
            <button type="button" id="auth-login-fail" class="demo-btn demo-btn-danger">PIN Salah (401)</button>
          </div>
        </div>

        <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.2);border-radius:12px;padding:16px;">
          <strong style="color:#fb923c;font-size:0.86rem;display:block;margin-bottom:10px;">Tahap 2: Otorisasi (AuthZ)</strong>
          <p style="font-size:0.78rem;color:#94a3b8;margin-bottom:12px;">Coba akses fitur berdasarkan hak akses ("Kamu boleh apa?").</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="auth-open-profile" class="demo-btn">Buka Profil &amp; Tagihan Saya (Mahasiswa &amp; Admin)</button>
            <button type="button" id="auth-open-admin" class="demo-btn demo-btn-orange">Buka Panel Admin Kampus (Khusus Admin)</button>
            <button type="button" id="auth-reset" class="demo-btn">Reset Simulasi</button>
          </div>
        </div>
      </div>
      <div id="auth-result" style="margin-top:16px;padding:14px 16px;border-radius:12px;background:#060b18;border:1px solid rgba(148,163,184,0.22);font-size:0.85rem;"></div>
    `;
  }

  function init() {
    document.getElementById('auth-login-ok')?.addEventListener('click', loginSuccess);
    document.getElementById('auth-login-fail')?.addEventListener('click', loginFail);
    document.getElementById('auth-open-profile')?.addEventListener('click', () => accessPage('tagihan_saya'));
    document.getElementById('auth-open-admin')?.addEventListener('click', () => accessPage('panel_admin'));
    document.getElementById('auth-reset')?.addEventListener('click', reset);
    reset();
  }

  function loginSuccess() {
    const sel = document.getElementById('auth-account')?.value || 'khatarina';
    currentUser = accounts[sel];
    setResult(true, `AuthN Berhasil: Selamat datang, ${currentUser.name} (role: ${currentUser.role}). Silakan uji akses fitur di Tahap 2.`);
    renderStatus();
  }

  function loginFail() {
    currentUser = null;
    setResult(false, `401 Unauthorized (AuthN Gagal): PIN/password salah! Identitas tidak dapat dibuktikan.`);
    renderStatus();
  }

  function accessPage(page) {
    if (!currentUser) {
      setResult(false, `401 Unauthorized: Anda belum login. Server menolak sebelum memeriksa izin.`);
      return;
    }
    if (currentUser.perms.includes(page)) {
      setResult(true, `200 OK (AuthZ Diizinkan): ${currentUser.name} (role: ${currentUser.role}) berhak mengakses "${page}".`);
    } else {
      setResult(false, `403 Forbidden (AuthZ Ditolak): ${currentUser.name} SUDAH login (identitas benar), tetapi role "${currentUser.role}" TIDAK memiliki izin ke "${page}"!`);
    }
  }

  function reset() {
    currentUser = null;
    setResult(null, 'Pilih akun lalu klik "Login PIN Benar" atau langsung coba akses fitur untuk melihat perbedaan 401 vs 403.');
    renderStatus();
  }

  function setResult(ok, msg) {
    const el = document.getElementById('auth-result');
    if (!el) return;
    if (ok === null) el.innerHTML = `<span class="text-soft">${msg}</span>`;
    else if (ok) el.innerHTML = `<span class="text-emerald">✓ ${msg}</span>`;
    else el.innerHTML = `<span class="text-coral">✗ ${msg}</span>`;
  }

  function renderStatus() {
    const statusEl = document.getElementById('auth-status');
    if (!statusEl) return;
    statusEl.className = currentUser ? 'badge badge-success' : 'badge';
    statusEl.textContent = currentUser ? `Login: ${currentUser.name} (${currentUser.role})` : 'Belum Login';
  }

  return { getTemplate, init, reset };
})();
