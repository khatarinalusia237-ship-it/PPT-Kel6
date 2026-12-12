// ==========================================================================
// DEMO C: OAUTH 2.0 AUTHORIZATION CODE + PKCE (8 LANGKAH + SCOPE)
// ==========================================================================

window.OAuthDemo = (function () {
  let step = 0; // 0 = siap, 1..8 = langkah sequence

  const stepsInfo = [
    {
      title: 'Siap Memulai Simulasi OAuth 2.0 + PKCE',
      from: -1, to: -1,
      desc: 'Pilih scope yang diminta aplikasi, lalu klik "Mulai Simulasi" atau "Langkah Berikutnya".',
      packet: 'Belum ada request.'
    },
    {
      title: '1. Aplikasi meminta izin ke Authorization Server',
      from: 1, to: 2,
      desc: 'Aplikasi membuat code_verifier acak & code_challenge (SHA-256), lalu mengarahkan pengguna ke /authorize.',
      packet: 'GET /authorize?response_type=code&client_id=app-kampus&scope={SCOPES}&code_challenge=E9Melhoa...'
    },
    {
      title: '2. Pengguna melihat halaman login & persetujuan',
      from: 2, to: 0,
      desc: 'Auth Server menampilkan halaman login kampus dan daftar izin (scope) yang diminta aplikasi.',
      packet: 'Halaman Consent: "Aplikasi Kampus meminta akses: {SCOPES}"'
    },
    {
      title: '3. Pengguna melakukan login dan menyetujui izin',
      from: 0, to: 2,
      desc: 'Resource Owner (Khatarina) login dengan kredensialnya dan menekan "Izinkan" tanpa memberikan password ke aplikasi.',
      packet: 'POST /consent (user=khatarina, approved_scopes="{SCOPES}")'
    },
    {
      title: '4. Authorization Server mengembalikan authorization code',
      from: 2, to: 1,
      desc: 'Auth Server mengirim authorization code sementara sekali pakai ke Redirect URI aplikasi.',
      packet: '302 Redirect -> myapp://callback?code=authz_code_88412'
    },
    {
      title: '5. Aplikasi mengirim code dan code_verifier',
      from: 1, to: 2,
      desc: 'Aplikasi menukar code dengan token di back-channel sambil menyertakan code_verifier asli untuk verifikasi PKCE.',
      packet: 'POST /token { code: "authz_code_88412", code_verifier: "dBjftJeZ4CVP-mB92K27uhbU..." }'
    },
    {
      title: '6. Server mengembalikan access token dan refresh token',
      from: 2, to: 1,
      desc: 'PKCE cocok! Auth Server menerbitkan access_token (hanya berisi scope yang disetujui) dan refresh_token.',
      packet: '200 OK { access_token: "eyJhbGci...", refresh_token: "rt_9f8a...", scope: "{SCOPES}", expires_in: 900 }'
    },
    {
      title: '7. Aplikasi mengirim access token untuk meminta data API',
      from: 1, to: 3,
      desc: 'Client memanggil Resource Server (Invoice API) dengan header Authorization: Bearer.',
      packet: 'GET /v1/invoices HTTP/1.1\nAuthorization: Bearer eyJhbGci... (scope: {SCOPES})'
    },
    {
      title: '8. Resource Server memvalidasi token dan mengembalikan data',
      from: 3, to: 1,
      desc: 'Resource Server memvalidasi signature, exp, iss, aud, serta scope. Data hanya dikembalikan jika scope sesuai.',
      packet: '{API_RESULT}'
    }
  ];

  function getSelectedScopes() {
    const boxes = ['scope-profile', 'scope-email', 'scope-invoice'];
    const selected = boxes
      .map(id => document.getElementById(id))
      .filter(el => el && el.checked)
      .map(el => el.value);
    return selected.length ? selected.join(' ') : '(tidak ada scope)';
  }

  function getTemplate() {
    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <!-- Scope & Controls -->
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.2);border-radius:12px;padding:12px 14px;">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:0.8rem;">
            <strong style="color:#fca5a5;">Pilih Scope:</strong>
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="checkbox" id="scope-profile" value="profile" checked /> <code>profile</code></label>
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="checkbox" id="scope-email" value="email" checked /> <code>email</code></label>
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;"><input type="checkbox" id="scope-invoice" value="invoice:read" checked /> <code>invoice:read</code></label>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="oauth-start" class="demo-btn demo-btn-primary">Mulai</button>
            <button type="button" id="oauth-prev" class="demo-btn">← Sebelumnya</button>
            <button type="button" id="oauth-next" class="demo-btn demo-btn-emerald">Berikutnya →</button>
            <button type="button" id="oauth-reset" class="demo-btn">Reset</button>
          </div>
        </div>

        <!-- 4 Actors Visual Stage -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;">
          <div id="oauth-actor-0" class="oauth-actor-card" style="background:rgba(100,116,139,0.16);border:2px solid #64748b;border-radius:12px;padding:12px;text-align:center;transition:all 0.25s;">
            <div style="font-size:0.7rem;font-weight:700;color:#cbd5e1;">AKTOR 1</div>
            <div style="font-size:0.88rem;font-weight:800;">Resource Owner</div>
            <div style="font-size:0.74rem;color:#94a3b8;">Pengguna (Khatarina)</div>
          </div>
          <div id="oauth-actor-1" class="oauth-actor-card" style="background:rgba(124,58,237,0.16);border:2px solid #7c3aed;border-radius:12px;padding:12px;text-align:center;transition:all 0.25s;">
            <div style="font-size:0.7rem;font-weight:700;color:#c4b5fd;">AKTOR 2</div>
            <div style="font-size:0.88rem;font-weight:800;">Client</div>
            <div style="font-size:0.74rem;color:#94a3b8;">Aplikasi Web / Flutter</div>
          </div>
          <div id="oauth-actor-2" class="oauth-actor-card" style="background:rgba(249,115,22,0.16);border:2px solid #f97316;border-radius:12px;padding:12px;text-align:center;transition:all 0.25s;">
            <div style="font-size:0.7rem;font-weight:700;color:#fdba74;">AKTOR 3</div>
            <div style="font-size:0.88rem;font-weight:800;">Authorization Server</div>
            <div style="font-size:0.74rem;color:#94a3b8;">auth.kampus.id</div>
          </div>
          <div id="oauth-actor-3" class="oauth-actor-card" style="background:rgba(200,16,46,0.16);border:2px solid #c8102e;border-radius:12px;padding:12px;text-align:center;transition:all 0.25s;">
            <div style="font-size:0.7rem;font-weight:700;color:#5eead4;">AKTOR 4</div>
            <div style="font-size:0.88rem;font-weight:800;">Resource Server</div>
            <div style="font-size:0.74rem;color:#94a3b8;">Invoice API</div>
          </div>
        </div>

        <!-- Step Progress Bar -->
        <div id="oauth-step-bar" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;">
          ${[1,2,3,4,5,6,7,8].map(n => `<button type="button" class="demo-btn oauth-step-dot" data-step="${n}" style="padding:5px;font-size:0.74rem;">${n}</button>`).join('')}
        </div>

        <!-- Step Info & Packet -->
        <div style="background:rgba(15,27,53,0.9);border:1px solid rgba(148,163,184,0.24);border-radius:12px;padding:14px 16px;">
          <div id="oauth-step-title" style="font-size:0.95rem;font-weight:800;color:#e63950;margin-bottom:4px;"></div>
          <p id="oauth-step-desc" style="font-size:0.82rem;color:#cbd5e1;margin-bottom:10px;"></p>
          <div style="font-size:0.74rem;color:#94a3b8;margin-bottom:4px;">Request / Response yang berpindah:</div>
          <pre id="oauth-packet-box" class="demo-code-box"></pre>
        </div>
      </div>
    `;
  }

  function init() {
    document.getElementById('oauth-start')?.addEventListener('click', () => { step = 1; render(); });
    document.getElementById('oauth-next')?.addEventListener('click', () => { if (step < 8) step++; render(); });
    document.getElementById('oauth-prev')?.addEventListener('click', () => { if (step > 0) step--; render(); });
    document.getElementById('oauth-reset')?.addEventListener('click', reset);
    document.querySelectorAll('.oauth-step-dot').forEach(btn => {
      btn.addEventListener('click', () => {
        step = parseInt(btn.getAttribute('data-step'), 10);
        render();
      });
    });
    ['scope-profile', 'scope-email', 'scope-invoice'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', render);
    });
    reset();
  }

  function reset() {
    step = 0;
    render();
  }

  function render() {
    const info = stepsInfo[step];
    const scopes = getSelectedScopes();
    const hasInvoiceScope = document.getElementById('scope-invoice')?.checked;

    const titleEl = document.getElementById('oauth-step-title');
    const descEl = document.getElementById('oauth-step-desc');
    const pktEl = document.getElementById('oauth-packet-box');
    if (!titleEl) return;

    titleEl.textContent = info.title;
    descEl.textContent = info.desc;

    let apiRes = hasInvoiceScope
      ? `200 OK — { "id": 101, "owner": "khatarina", "item": "UKT Semester 5", "amount": 3500000 }\n(Izin sesuai scope: ${scopes})`
      : `403 Forbidden — { "error": "insufficient_scope", "required": "invoice:read", "token_scope": "${scopes}" }`;

    pktEl.textContent = info.packet
      .replace(/\{SCOPES\}/g, scopes)
      .replace('{API_RESULT}', apiRes);

    // Highlight active actors
    for (let i = 0; i < 4; i++) {
      const el = document.getElementById(`oauth-actor-${i}`);
      if (!el) continue;
      const active = i === info.from || i === info.to;
      el.style.transform = active ? 'translateY(-3px) scale(1.02)' : 'none';
      el.style.boxShadow = active ? '0 0 20px rgba(59, 130, 246, 0.45)' : 'none';
      el.style.opacity = step === 0 || active ? '1' : '0.6';
    }

    // Highlight step dots
    document.querySelectorAll('.oauth-step-dot').forEach(btn => {
      const n = parseInt(btn.getAttribute('data-step'), 10);
      btn.className = n === step
        ? 'demo-btn demo-btn-primary oauth-step-dot'
        : n < step
          ? 'demo-btn demo-btn-emerald oauth-step-dot'
          : 'demo-btn oauth-step-dot';
    });
  }

  return { getTemplate, init, reset };
})();
