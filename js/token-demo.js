// ==========================================================================
// SLIDE 18: ACCESS TOKEN EXPIRED & REFRESH TOKEN DEMO
// ==========================================================================

window.TokenDemo = (function () {
  let timeLeft = 0;
  let timerId = null;
  let tokenVersion = 1;
  let hasStarted = false;
  let refreshRevoked = false;

  function init() {
    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    bind('td-start', start);
    bind('td-accel', accelerate);
    bind('td-req', requestApi);
    bind('td-refresh', refreshToken);
    bind('td-revoke', revokeRefresh);
    bind('td-reset', reset);
    render();
  }

  function start() {
    stopTimer();
    hasStarted = true;
    timeLeft = 15;
    tokenVersion = 1;
    setLog('Access Token v1 diterbitkan (berlaku 15 detik).');
    startTimer();
    render();
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--;
        render();
        if (timeLeft === 0) {
          stopTimer();
          setLog('Access Token KEDALUWARSA! Request API akan ditolak.');
          render();
        }
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function accelerate() {
    if (!hasStarted || timeLeft === 0) return;
    timeLeft = Math.max(0, timeLeft - 5);
    if (timeLeft === 0) {
      stopTimer();
      setLog('Waktu dipercepat → Access Token KEDALUWARSA!');
    } else {
      setLog(`Waktu dipercepat (-5s). Sisa waktu: ${timeLeft}s.`);
    }
    render();
  }

  function requestApi() {
    const resEl = document.getElementById('td-api-res');
    if (!hasStarted) {
      resEl.innerHTML = '<span class="text-soft">Klik Start terlebih dahulu untuk menerbitkan token.</span>';
      return;
    }
    if (timeLeft > 0) {
      resEl.innerHTML = `<span class="text-emerald">200 OK</span> — Data API berhasil diambil menggunakan <code>atk_v${tokenVersion}</code>.`;
      setLog(`Request API berhasil dengan token v${tokenVersion}.`);
    } else {
      resEl.innerHTML = `<span class="text-coral">401 Unauthorized</span> — <code>token_expired</code>. Silakan lakukan Refresh Token!`;
      setLog('Request API ditolak (401) karena Access Token sudah kedaluwarsa.');
    }
  }

  function refreshToken() {
    if (!hasStarted) return;
    if (refreshRevoked) {
      setLog('Refresh Token TELAH DICABUT (Revoked)! Pengguna harus login ulang.');
      const resEl = document.getElementById('td-api-res');
      if (resEl) resEl.innerHTML = `<span class="text-coral">401 Unauthorized — Refresh Token sudah dicabut oleh server.</span>`;
      return;
    }
    tokenVersion++;
    timeLeft = 15;
    startTimer();
    setLog(`Refresh Token valid! Access Token baru (v${tokenVersion}) diterbitkan (15s).`);
    const resEl = document.getElementById('td-api-res');
    if (resEl) resEl.innerHTML = `<span class="text-cyan">Token diperbarui ke v${tokenVersion}. Silakan coba Request API lagi.</span>`;
    render();
  }

  function revokeRefresh() {
    if (!hasStarted) return;
    refreshRevoked = true;
    setLog('Refresh Token dicabut (Revoked) oleh Authorization Server.');
    render();
  }

  function reset() {
    stopTimer();
    hasStarted = false;
    refreshRevoked = false;
    timeLeft = 0;
    tokenVersion = 1;
    const resEl = document.getElementById('td-api-res');
    if (resEl) resEl.textContent = 'Belum ada request API.';
    setLog('Klik "Start" untuk menerbitkan Access Token.');
    render();
  }

  function setLog(msg) {
    const el = document.getElementById('td-log');
    if (el) el.textContent = msg;
  }

  function render() {
    const timerEl = document.getElementById('td-timer');
    const statusEl = document.getElementById('td-status');
    const tokenEl = document.getElementById('td-token-name');
    if (!timerEl) return;

    timerEl.textContent = `${timeLeft}s`;
    if (tokenEl) tokenEl.textContent = hasStarted ? `atk_v${tokenVersion}_live` : '-';

    if (!hasStarted) {
      statusEl.className = 'badge';
      statusEl.textContent = 'IDLE';
    } else if (timeLeft > 0) {
      statusEl.className = 'badge badge-success';
      statusEl.textContent = 'AKTIF';
    } else {
      statusEl.className = 'badge badge-danger';
      statusEl.textContent = 'EXPIRED';
    }
  }

  return { init, reset };
})();

