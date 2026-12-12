// ==========================================================================
// DEMO E (VALIDASI JWT 6 KONDISI) & DEMO F (PENYATUAN 3 MATERI 6 TAHAPAN)
// ==========================================================================

window.ExtraDemos = (function () {
  // ------------------------------------------------------------------------
  // DEMO E: VALIDASI JWT (Slide 19)
  // ------------------------------------------------------------------------
  const jwtScenarios = {
    valid: {
      label: '1. Signature Valid & Semua Claim Cocok',
      checks: [
        { name: 'Signature (RS256/HS256)', ok: true, note: 'Tanda tangan cocok dengan kunci server.' },
        { name: 'exp / nbf', ok: true, note: 'Token masih berlaku (belum kedaluwarsa).' },
        { name: 'iss (Issuer)', ok: true, note: 'https://auth.kampus.id sesuai daftar tepercaya.' },
        { name: 'aud (Audience)', ok: true, note: 'api-kampus sesuai target API ini.' },
        { name: 'scope / role', ok: true, note: 'Memiliki scope invoice:read.' }
      ],
      status: '200 OK — Token Diterima',
      ok: true,
      reason: 'Seluruh pemeriksaan lolos. Server melanjutkan ke pemeriksaan kepemilikan objek (owner == sub).'
    },
    bad_sig: {
      label: '2. Signature Tidak Valid',
      checks: [
        { name: 'Signature', ok: false, note: 'Signature tidak cocok / alg="none" ditolak!' },
        { name: 'exp / nbf', ok: true, note: 'Belum diperiksa lebih lanjut.' },
        { name: 'iss', ok: true, note: '-' },
        { name: 'aud', ok: true, note: '-' },
        { name: 'scope', ok: true, note: '-' }
      ],
      status: '401 Unauthorized — Token Ditolak',
      ok: false,
      reason: 'Isi token kemungkinan telah diubah atau ditandatangani oleh kunci yang salah.'
    },
    expired: {
      label: '3. Token Kedaluwarsa (exp)',
      checks: [
        { name: 'Signature', ok: true, note: 'Signature asli.' },
        { name: 'exp / nbf', ok: false, note: 'exp sudah lewat dari waktu server saat ini!' },
        { name: 'iss', ok: true, note: 'https://auth.kampus.id' },
        { name: 'aud', ok: true, note: 'api-kampus' },
        { name: 'scope', ok: true, note: 'invoice:read' }
      ],
      status: '401 Unauthorized — Token Kedaluwarsa',
      ok: false,
      reason: 'Access token sudah habis masa berlakunya. Client harus meminta token baru memakai refresh token.'
    },
    bad_iss: {
      label: '4. Issuer (iss) Tidak Sesuai',
      checks: [
        { name: 'Signature', ok: true, note: 'Signature valid.' },
        { name: 'exp / nbf', ok: true, note: 'Masih berlaku.' },
        { name: 'iss (Issuer)', ok: false, note: 'iss = "https://auth.palsu.com" != "https://auth.kampus.id"' },
        { name: 'aud', ok: true, note: 'api-kampus' },
        { name: 'scope', ok: true, note: 'invoice:read' }
      ],
      status: '401 Unauthorized — Issuer Ditolak',
      ok: false,
      reason: 'Token tidak diterbitkan oleh Authorization Server yang dipercaya.'
    },
    bad_aud: {
      label: '5. Audience (aud) Tidak Sesuai',
      checks: [
        { name: 'Signature', ok: true, note: 'Signature valid.' },
        { name: 'exp / nbf', ok: true, note: 'Masih berlaku.' },
        { name: 'iss', ok: true, note: 'https://auth.kampus.id' },
        { name: 'aud (Audience)', ok: false, note: 'aud = "api-perpustakaan" != "api-kampus"' },
        { name: 'scope', ok: true, note: 'invoice:read' }
      ],
      status: '401 Unauthorized — Audience Tidak Cocok',
      ok: false,
      reason: 'Token milik layanan lain tidak boleh dipakai di API Invoice Kampus.'
    },
    bad_scope: {
      label: '6. Scope Tidak Mencukupi',
      checks: [
        { name: 'Signature', ok: true, note: 'Signature valid.' },
        { name: 'exp / nbf', ok: true, note: 'Masih berlaku.' },
        { name: 'iss', ok: true, note: 'https://auth.kampus.id' },
        { name: 'aud', ok: true, note: 'api-kampus' },
        { name: 'scope / role', ok: false, note: 'Token hanya punya "profile", butuh "invoice:read"!' }
      ],
      status: '403 Forbidden — Izin Tidak Cukup',
      ok: false,
      reason: 'Token asli dan masih berlaku (AuthN lolos), tetapi scope tidak mencukupi untuk endpoint ini (AuthZ gagal).'
    }
  };

  function getJwtValTemplate() {
    return `
      <div style="display:grid;grid-template-columns:0.9fr 1.2fr;gap:18px;">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:0.8rem;font-weight:700;color:#c4b5fd;margin-bottom:4px;">Pilih Kondisi Token Masuk:</div>
          ${Object.entries(jwtScenarios).map(([k, v]) => `
            <button type="button" class="demo-btn jwt-scen-btn" data-scen="${k}" style="justify-content:flex-start;text-align:left;">${v.label}</button>
          `).join('')}
        </div>
        <div style="background:rgba(15,27,53,0.9);border:1px solid rgba(148,163,184,0.22);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.88rem;">Hasil Pemeriksaan Checklist Server</strong>
            <span id="jwtv-status" class="badge"></span>
          </div>
          <div id="jwtv-list" style="display:flex;flex-direction:column;gap:8px;"></div>
          <div id="jwtv-reason" style="font-size:0.82rem;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.04);"></div>
        </div>
      </div>
    `;
  }

  function initJwtValDemo() {
    const renderScenario = (key) => {
      const s = jwtScenarios[key];
      if (!s) return;
      document.querySelectorAll('.jwt-scen-btn').forEach(b => {
        b.classList.toggle('demo-btn-purple', b.dataset.scen === key);
      });
      const st = document.getElementById('jwtv-status');
      const list = document.getElementById('jwtv-list');
      const rsn = document.getElementById('jwtv-reason');
      if (!st || !list || !rsn) return;
      st.className = s.ok ? 'badge badge-success' : 'badge badge-danger';
      st.textContent = s.status;
      list.innerHTML = s.checks.map(c => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid ${c.ok ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.4)'};">
          <div>
            <strong style="font-size:0.8rem;">${c.name}</strong>
            <div style="font-size:0.74rem;color:#94a3b8;">${c.note}</div>
          </div>
          <span class="badge ${c.ok ? 'badge-success' : 'badge-danger'}">${c.ok ? 'Valid' : 'Tidak Valid'}</span>
        </div>
      `).join('');
      rsn.innerHTML = `<strong>Alasan:</strong> ${s.reason}`;
    };

    document.querySelectorAll('.jwt-scen-btn').forEach(btn => {
      btn.addEventListener('click', () => renderScenario(btn.dataset.scen));
    });
    renderScenario('valid');
  }

  // ------------------------------------------------------------------------
  // DEMO F: PENYATUAN TIGA MATERI (Slide 29 — 6 Tahapan Request)
  // ------------------------------------------------------------------------
  const e2eSteps = [
    { layer: 'OAuth 2.0', color: '#7a0c1e', title: 'Langkah 1: Login & Izin (Code + PKCE)', detail: 'Khatarina login di auth.kampus.id dan menyetujui scope invoice:read. Aplikasi tidak pernah melihat password Khatarina.' },
    { layer: 'JWT', color: '#7c3aed', title: 'Langkah 2: Terima Token (JWT Access Token)', detail: 'Authorization Server mengembalikan JWT berisi sub="khatarina", scope="invoice:read", iss, aud, dan exp.' },
    { layer: 'JWT', color: '#7c3aed', title: 'Langkah 3: Kirim Request (Authorization: Bearer)', detail: 'Aplikasi memanggil GET /api/invoices/101 dengan menyertakan JWT di header Authorization.' },
    { layer: 'JWT', color: '#7c3aed', title: 'Langkah 4: Validasi Token', detail: 'API Gateway memverifikasi signature, exp/nbf, iss, dan aud secara stateless tanpa query database sesi.' },
    { layer: 'API Security', color: '#f97316', title: 'Langkah 5: Cek Izin (scope / role)', detail: 'Server memastikan token memiliki scope "invoice:read" untuk mengakses endpoint tagihan.' },
    { layer: 'API Security', color: '#f97316', title: 'Langkah 6: Cek Pemilik (owner == sub, Anti-BOLA)', detail: 'Invoice Service memeriksa bahwa pemilik invoice 101 adalah "khatarina" (cocok dengan sub di token) → 200 OK Data Diterima!' }
  ];

  function getE2eTemplate() {
    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.84rem;color:#cbd5e1;">Klik langkah di bawah atau gunakan tombol untuk menelusuri perjalanan satu request:</span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="e2e-prev" class="demo-btn">← Sebelumnya</button>
            <button type="button" id="e2e-next" class="demo-btn demo-btn-emerald">Langkah Berikutnya →</button>
            <button type="button" id="e2e-reset" class="demo-btn">Reset</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;">
          ${e2eSteps.map((s, i) => `
            <button type="button" class="e2e-node" data-idx="${i}" style="text-align:left;padding:10px;border-radius:10px;background:rgba(255,255,255,0.04);border:2px solid ${s.color};transition:all 0.2s;">
              <div style="font-size:0.68rem;font-weight:700;color:${s.color};">${s.layer}</div>
              <div style="font-size:0.78rem;font-weight:700;margin-top:2px;">Langkah ${i + 1}</div>
            </button>
          `).join('')}
        </div>
        <div id="e2e-detail-box" style="background:#060b18;border:1px solid rgba(148,163,184,0.24);border-radius:12px;padding:16px;"></div>
      </div>
    `;
  }

  function initE2eDemo() {
    let idx = 0;
    const render = () => {
      const s = e2eSteps[idx];
      document.querySelectorAll('.e2e-node').forEach((n, i) => {
        n.style.opacity = i <= idx ? '1' : '0.45';
        n.style.transform = i === idx ? 'translateY(-3px)' : 'none';
        n.style.boxShadow = i === idx ? `0 0 18px ${e2eSteps[i].color}66` : 'none';
      });
      const box = document.getElementById('e2e-detail-box');
      if (box) {
        box.innerHTML = `
          <span class="badge" style="background:${s.color}33;border-color:${s.color};color:#fff;margin-bottom:8px;">${s.layer}</span>
          <h4 style="font-size:1rem;margin-bottom:6px;">${s.title}</h4>
          <p style="font-size:0.85rem;color:#cbd5e1;line-height:1.55;">${s.detail}</p>
        `;
      }
    };
    document.querySelectorAll('.e2e-node').forEach(btn => {
      btn.addEventListener('click', () => { idx = parseInt(btn.dataset.idx, 10); render(); });
    });
    document.getElementById('e2e-next')?.addEventListener('click', () => { if (idx < e2eSteps.length - 1) idx++; render(); });
    document.getElementById('e2e-prev')?.addEventListener('click', () => { if (idx > 0) idx--; render(); });
    document.getElementById('e2e-reset')?.addEventListener('click', () => { idx = 0; render(); });
    render();
  }

  return { getJwtValTemplate, initJwtValDemo, getE2eTemplate, initE2eDemo };
})();
