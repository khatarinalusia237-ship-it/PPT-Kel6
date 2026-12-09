// ==========================================================================
// EXTRA INTERACTIVE DEMOS (DEMO 4: PKCE, DEMO 7: JWT VALIDATION,
// DEMO 8: FAILURE SCENARIOS, DEMO 9: EVENT-DRIVEN ARCHITECTURE)
// ==========================================================================

window.ExtraDemos = (function () {
  // DEMO 4: OAUTH 2.0 + PKCE STEP-BY-STEP
  function initPkceDemo() {
    const steps = [
      { actor: "Pengguna & Aplikasi", msg: "1. Mulai Login: Aplikasi membuat code_verifier acak & code_challenge (S256), lalu redirect ke /authorize.", detail: "state=xyz123 | code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM" },
      { actor: "Authorization Server", msg: "2. Izinkan Akses: Pengguna login dan menyetujui scope (read:orders).", detail: "Pengguna menekan 'Izinkan'. Auth Server mencatat persetujuan." },
      { actor: "Authorization Server → Aplikasi", msg: "3. Kirim Authorization Code: Server mengembalikan code sekali pakai ke redirect_uri.", detail: "302 Redirect ?code=AUTHZ_991&state=xyz123 (state cocok!)" },
      { actor: "Aplikasi → Authorization Server", msg: "4. Verifikasi PKCE: Aplikasi POST /token dengan code + code_verifier asli.", detail: "Server menghitung SHA256(code_verifier) dan mencocokkan dengan code_challenge." },
      { actor: "Authorization Server", msg: "5. Terbitkan Token: Verifikasi PKCE berhasil! Access Token (JWT) & Refresh Token diterbitkan.", detail: "access_token: eyJhbGciOi... | expires_in: 300s" },
      { actor: "Aplikasi → Resource Server", msg: "6. Akses API: Aplikasi memanggil GET /api/orders dengan Authorization: Bearer <token>.", detail: "200 OK — Data pesanan dikembalikan setelah cek signature & kepemilikan." }
    ];
    let idx = 0;
    const out = document.getElementById('pkce-out');
    const render = (err) => {
      if (!out) return;
      if (err) {
        out.innerHTML = `<span class="badge badge-danger">GAGAL (Simulasi Error)</span><p style="margin-top:8px;">${err}</p>`;
        return;
      }
      const s = steps[idx];
      out.innerHTML = `<span class="badge badge-success">Langkah ${idx + 1} / ${steps.length} • ${s.actor}</span><p style="margin-top:8px; font-weight:600;">${s.msg}</p><pre class="code-block" style="margin-top:8px; font-size:0.78rem;">${s.detail}</pre>`;
    };
    document.getElementById('pkce-next')?.addEventListener('click', () => { if (idx < steps.length - 1) idx++; render(); });
    document.getElementById('pkce-prev')?.addEventListener('click', () => { if (idx > 0) idx--; render(); });
    document.getElementById('pkce-bad-verifier')?.addEventListener('click', () => render("400 invalid_grant: code_verifier tidak cocok dengan code_challenge! Penukaran authorization code ditolak."));
    document.getElementById('pkce-bad-state')?.addEventListener('click', () => render("403 CSRF Detected: Parameter state tidak sama! Permintaan login dibatalkan."));
    document.getElementById('pkce-reset')?.addEventListener('click', () => { idx = 0; render(); });
    render();
  }

  // DEMO 7: JWT VALIDATION CHECKLIST
  function initJwtValDemo() {
    const checks = ['val-sig', 'val-exp', 'val-iss', 'val-aud', 'val-scope'];
    const run = () => {
      const out = document.getElementById('jwt-val-out');
      if (!out) return;
      const failed = checks.filter(id => !document.getElementById(id)?.checked);
      if (failed.length === 0) {
        out.innerHTML = `<span class="badge badge-success">200 OK • Token Diterima</span><p style="margin-top:6px;">Semua pemeriksaan (Signature, exp, iss, aud, scope) lolos. API memproses request.</p>`;
      } else {
        const isScopeOnly = failed.length === 1 && failed[0] === 'val-scope';
        const code = isScopeOnly ? '403 Forbidden' : '401 Unauthorized';
        out.innerHTML = `<span class="badge badge-danger">${code} • Token Ditolak</span><p style="margin-top:6px;">Pemeriksaan gagal pada: <strong>${failed.join(', ')}</strong>. Prinsip: <em>Fail Closed</em> (tolak bila tidak valid).</p>`;
      }
    };
    checks.forEach(id => document.getElementById(id)?.addEventListener('change', run));
    run();
  }

  // DEMO 8: FAILURE SCENARIOS
  function initFailureDemo() {
    const data = {
      bola: { title: "1. BOLA pada /orders/{id}", fail: "API tidak cek kepemilikan.", impact: "Data pelanggan lain bocor.", detect: "Satu akun akses banyak ID; lonjakan 403/404.", fix: "Cek pemilik di query; test otomatis; alert enumerasi." },
      xss: { title: "2. Access token dicuri (XSS/log)", fail: "Token tersimpan tidak aman.", impact: "Penyerang menyamar sampai exp.", detect: "IP/perangkat berbeda memakai token sama.", fix: "Umur pendek, cookie HttpOnly, cabut sesi, jangan log token." },
      refresh: { title: "3. Refresh token bocor", fail: "Disimpan di tempat tak aman.", impact: "Akses berkepanjangan.", detect: "Refresh dipakai dua kali (reuse).", fix: "Rotasi, deteksi reuse lalu cabut semua token." },
      alg: { title: "4. JWT alg:none / secret lemah", fail: "Validasi signature longgar.", impact: "Token palsu diterima, eskalasi ke admin.", detect: "Request admin dari akun biasa; signature gagal.", fix: "Whitelist alg, secret kuat, rotasi kunci, uji validasi." }
    };
    const out = document.getElementById('fail-out');
    document.querySelectorAll('.fail-btn').forEach(b => {
      b.addEventListener('click', () => {
        const d = data[b.dataset.f];
        if (out && d) {
          out.innerHTML = `<h4 class="text-coral">${d.title}</h4><p style="margin-top:6px;"><strong>Gagal:</strong> ${d.fail} | <strong>Dampak:</strong> ${d.impact}</p><p style="margin-top:4px;"><strong>Deteksi:</strong> ${d.detect}</p><p class="text-emerald" style="margin-top:4px;"><strong>Penanganan:</strong> ${d.fix}</p>`;
        }
      });
    });
  }

  // DEMO 9: EVENT-DRIVEN ARCHITECTURE
  function initEdaDemo() {
    const comps = {
      gateway: "API Gateway: Memvalidasi JWT dari Mobile/Web sebelum meneruskan ke Order Service.",
      broker: "Broker (Topic OrderCreated): Autentikasi producer/consumer, ACL per topic (least privilege).",
      consumer: "Consumer (Stok/Pembayaran/Notifikasi): Memakai identitas layanan (Client Credentials/mTLS) & cek kepemilikan orderId (cegah BOLA async).",
      dlq: "DLQ (Dead-Letter Queue): Poison message sering berisi data pribadi—masking, batasi akses, tetapkan retensi."
    };
    const out = document.getElementById('eda-out');
    document.querySelectorAll('.eda-btn').forEach(b => {
      b.addEventListener('click', () => {
        if (out) out.textContent = comps[b.dataset.e];
      });
    });
  }

  return { initPkceDemo, initJwtValDemo, initFailureDemo, initEdaDemo };
})();

