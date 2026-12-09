// ==========================================================================
// DEMO 1: AUTHENTICATION VS AUTHORIZATION (SLIDE 11)
// ==========================================================================

window.AuthDemo = (function () {
  const accounts = {
    admin: { id: 1, name: "Admin", role: "admin", perms: ["profile", "orders", "admin_panel"] },
    salma: { id: 101, name: "Salma", role: "user", perms: ["profile", "orders"] },
    anggun: { id: 102, name: "Anggun", role: "user", perms: ["profile", "orders"] }
  };

  let currentUser = null;

  function init() {
    const bind = (id, fn) => document.getElementById(id)?.addEventListener('click', fn);
    bind('auth-login-ok', loginSuccess);
    bind('auth-login-fail', loginFail);
    bind('auth-open-profile', () => accessPage('profile'));
    bind('auth-open-admin', () => accessPage('admin_panel'));
    bind('auth-reset', reset);
    render();
  }

  function loginSuccess() {
    const sel = document.getElementById('auth-account')?.value || 'salma';
    currentUser = accounts[sel];
    setResult(true, `Authentication Berhasil! Selamat datang, ${currentUser.name} (Role: ${currentUser.role}).`);
    render();
  }

  function loginFail() {
    currentUser = null;
    setResult(false, `Authentication Gagal (401 Unauthorized): Password salah! Identitas tidak terverifikasi.`);
    render();
  }

  function accessPage(page) {
    if (!currentUser) {
      setResult(false, `401 Unauthorized: Anda belum login (Authentication gagal/belum dilakukan).`);
      return;
    }
    if (currentUser.perms.includes(page)) {
      setResult(true, `200 OK (Authorization Diizinkan): ${currentUser.name} memiliki hak akses ke halaman "${page}".`);
    } else {
      setResult(false, `403 Forbidden (Authorization Ditolak): ${currentUser.name} berhasil login, tetapi role "${currentUser.role}" TIDAK boleh mengakses "${page}"!`);
    }
  }

  function reset() {
    currentUser = null;
    setResult(null, 'Pilih akun lalu klik "Login Berhasil" atau "Login Gagal" untuk memulai.');
    render();
  }

  function setResult(ok, msg) {
    const el = document.getElementById('auth-result');
    if (!el) return;
    if (ok === null) el.innerHTML = `<span class="text-soft">${msg}</span>`;
    else if (ok) el.innerHTML = `<span class="text-emerald">✓ ${msg}</span>`;
    else el.innerHTML = `<span class="text-coral">✗ ${msg}</span>`;
  }

  function render() {
    const statusEl = document.getElementById('auth-status');
    if (!statusEl) return;
    if (currentUser) {
      statusEl.innerHTML = `<span class="badge badge-success">Logged In: ${currentUser.name} (${currentUser.role})</span>`;
    } else {
      statusEl.innerHTML = `<span class="badge">Belum Login</span>`;
    }
  }

  return { init, reset };
})();
