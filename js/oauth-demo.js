// ==========================================================================
// SLIDE 17: LIVE DEMO OAUTH 2.0
// ==========================================================================

window.OAuthDemo = (function () {
  let step = 0; // 0: idle, 1: consent, 2: code, 3: token, 4: api_ok, -1: denied
  let autoTimer = null;

  function init() {
    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    bind('oauth-start', () => setStep(1));
    bind('oauth-approve', () => setStep(2));
    bind('oauth-deny', () => setStep(-1));
    bind('oauth-next', nextStep);
    bind('oauth-prev', prevStep);
    bind('oauth-auto', startAuto);
    bind('oauth-pause', stopAuto);
    bind('oauth-reset', reset);
    render();
  }

  function setStep(s) {
    step = s;
    render();
  }

  function nextStep() {
    if (step === -1) return;
    if (step < 4) setStep(step + 1);
  }

  function prevStep() {
    if (step === -1) { setStep(1); return; }
    if (step > 0) setStep(step - 1);
  }

  function startAuto() {
    stopAuto();
    if (step === 0 || step === -1 || step === 4) step = 0;
    autoTimer = setInterval(() => {
      if (step === 1) setStep(2); // auto approve
      else if (step < 4 && step >= 0) setStep(step + 1);
      else stopAuto();
    }, 1500);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function reset() {
    stopAuto();
    step = 0;
    render();
  }

  function render() {
    const statusEl = document.getElementById('oauth-status-text');
    const consentEl = document.getElementById('oauth-consent-box');
    const codeEl = document.getElementById('oauth-code-val');
    const tokenEl = document.getElementById('oauth-token-val');
    const apiEl = document.getElementById('oauth-api-res');
    const approveBtn = document.getElementById('oauth-approve');
    const denyBtn = document.getElementById('oauth-deny');

    if (!statusEl) return;

    if (approveBtn) approveBtn.disabled = step !== 1;
    if (denyBtn) denyBtn.disabled = step !== 1;

    if (step === 0) {
      statusEl.innerHTML = '<span class="text-soft">1. Siap memulai. Klik <strong>Start</strong> untuk login dengan OAuth 2.0.</span>';
      consentEl.textContent = 'Menunggu permintaan otorisasi...';
      codeEl.textContent = '-';
      tokenEl.textContent = '-';
      apiEl.textContent = 'Belum ada request ke Resource Server.';
    } else if (step === 1) {
      statusEl.innerHTML = '<span class="text-violet">2. Permintaan Izin: Aplikasi meminta scope <code>profile:read photos:read</code>. Silakan Approve atau Deny.</span>';
      consentEl.innerHTML = '<strong>Aplikasi FotoCetak</strong> ingin mengakses:<br>• Lihat Profil (<code>profile:read</code>)<br>• Lihat Foto (<code>photos:read</code>)';
      codeEl.textContent = '-';
      tokenEl.textContent = '-';
      apiEl.textContent = 'Menunggu persetujuan pengguna...';
    } else if (step === -1) {
      statusEl.innerHTML = '<span class="text-coral">✗ Izin Ditolak (access_denied). Authorization Code & Token TIDAK diterbitkan!</span>';
      consentEl.innerHTML = '<span class="text-coral">Pengguna menolak memberikan akses.</span>';
      codeEl.textContent = 'TIDAK DITERBITKAN';
      tokenEl.textContent = 'TIDAK DITERBITKAN';
      apiEl.textContent = '401 Unauthorized — Akses ditolak.';
    } else if (step === 2) {
      statusEl.innerHTML = '<span class="text-emerald">3. Disetujui! Authorization Server menerbitkan Authorization Code sementara.</span>';
      consentEl.innerHTML = '<span class="text-emerald">✓ Pengguna menyetujui akses.</span>';
      codeEl.textContent = 'auth_code_9f8a7b6c';
      tokenEl.textContent = 'Menunggu penukaran code...';
      apiEl.textContent = 'Menunggu Access Token...';
    } else if (step === 3) {
      statusEl.innerHTML = '<span class="text-cyan">4. Authorization Code ditukarkan di backend → Access Token diterbitkan!</span>';
      codeEl.textContent = 'auth_code_9f8a7b6c (terpakai)';
      tokenEl.textContent = 'atk_live_eyJhbGciOi...8x9z';
      apiEl.textContent = 'Siap memanggil Resource Server...';
    } else if (step === 4) {
      statusEl.innerHTML = '<span class="text-emerald">5. Sukses! Client memakai Access Token untuk mengambil data dari Resource Server.</span>';
      codeEl.textContent = 'auth_code_9f8a7b6c (terpakai)';
      tokenEl.textContent = 'atk_live_eyJhbGciOi...8x9z';
      apiEl.textContent = '200 OK — { "user": "Salma", "photos": ["liburan.jpg", "wisuda.jpg"] }';
    }
  }

  return { init, reset };
})();

