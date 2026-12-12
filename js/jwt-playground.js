// ==========================================================================
// DEMO D: UNIFIED JWT PLAYGROUND + VALIDATOR (SLIDES 16–19)
// Real Web Crypto API (HS256 sign & verify) + Claims Validation
// ==========================================================================

window.JwtPlayground = (function () {
  const DEMO_SECRET = 'demo-kampus-secret-key';
  const EXPECTED_ISS = 'https://auth.kampus.id';
  const EXPECTED_AUD = 'api-kampus';
  const REQUIRED_SCOPE = 'invoice:read';

  const defaultHeader = { alg: 'HS256', typ: 'JWT' };
  const makeDefaultPayload = () => {
    const now = Math.floor(Date.now() / 1000);
    return {
      iss: EXPECTED_ISS,
      sub: 'khatarina',
      aud: EXPECTED_AUD,
      scope: 'invoice:read',
      iat: now,
      exp: now + 900
    };
  };

  function base64UrlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlEncodeBytes(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlDecodeBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function base64UrlDecode(str) {
    return new TextDecoder().decode(base64UrlDecodeBytes(str));
  }

  async function importHmacKey(secret, usage) {
    return crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      [usage]
    );
  }

  async function signHS256(data, secret) {
    const key = await importHmacKey(secret, 'sign');
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
    return base64UrlEncodeBytes(sig);
  }

  async function verifyHS256(signingInput, sigB64, secret) {
    try {
      const key = await importHmacKey(secret, 'verify');
      const sigBytes = base64UrlDecodeBytes(sigB64);
      return await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(signingInput));
    } catch {
      return false;
    }
  }

  function getTemplate() {
    return `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;gap:8px;border-bottom:1px solid rgba(170,181,197,0.2);padding-bottom:10px;">
          <button type="button" id="jwt-tab-play" class="demo-btn demo-btn-purple">1. Playground (Encode &amp; Decode)</button>
          <button type="button" id="jwt-tab-val" class="demo-btn">2. Validator Server (Kriptografi + Claims)</button>
        </div>

        <!-- TAB 1: PLAYGROUND -->
        <div id="jwt-pane-play" style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div>
              <label style="font-size:0.76rem;font-weight:700;color:#f472b6;display:block;margin-bottom:4px;">Header (JSON)</label>
              <textarea id="jwt-header-input" class="demo-textarea" rows="3"></textarea>
            </div>
            <div>
              <label style="font-size:0.76rem;font-weight:700;color:#a18bdf;display:block;margin-bottom:4px;">Payload / Claims (JSON)</label>
              <textarea id="jwt-payload-input" class="demo-textarea" rows="7"></textarea>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" id="jwt-gen" class="demo-btn demo-btn-purple">Encode JWT</button>
              <button type="button" id="jwt-decode" class="demo-btn">Decode JWT</button>
              <button type="button" id="jwt-tamper" class="demo-btn demo-btn-danger">Tamper Payload</button>
              <button type="button" id="jwt-go-val" class="demo-btn demo-btn-emerald">Validasi di Server →</button>
              <button type="button" id="jwt-reset" class="demo-btn">Reset</button>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span style="font-size:0.76rem;font-weight:700;color:#66c9d5;">Token JWT (Header.Payload.Signature):</span>
                <span id="jwt-verify-result"></span>
              </div>
              <div id="jwt-colored-preview" class="demo-code-box" style="min-height:78px;font-size:0.74rem;line-height:1.55;"></div>
              <textarea id="jwt-token-output" class="demo-textarea" rows="3" style="margin-top:6px;"></textarea>
            </div>
            <div>
              <div style="font-size:0.76rem;font-weight:700;color:#cbd5e1;margin-bottom:4px;">Hasil Decode Base64URL (Terbaca Tanpa Kunci):</div>
              <pre id="jwt-decoded-output" class="demo-code-box" style="min-height:110px;"></pre>
            </div>
            <div style="background:rgba(240,173,101,0.12);border:1px solid rgba(240,173,101,0.35);border-radius:10px;padding:8px 12px;font-size:0.75rem;color:#fde68a;">
              <strong>Catatan:</strong> Base64URL adalah <em>encoding</em>, <strong>bukan enkripsi</strong>. Signature menjaga keaslian &amp; keutuhan token.
            </div>
          </div>
        </div>

        <!-- TAB 2: VALIDATOR -->
        <div id="jwt-pane-val" style="display:none;grid-template-columns:0.88fr 1.25fr;gap:16px;">
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:0.78rem;font-weight:700;color:#a18bdf;margin-bottom:2px;">Uji Kondisi Token (Kriptografi Nyata):</div>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="valid" style="justify-content:flex-start;">1. Token Valid (Semua Cocok)</button>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="bad_sig" style="justify-content:flex-start;">2. Signature Tidak Valid / Tampered</button>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="expired" style="justify-content:flex-start;">3. Token Kedaluwarsa (exp lewat)</button>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="bad_iss" style="justify-content:flex-start;">4. Issuer (iss) Tidak Sesuai</button>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="bad_aud" style="justify-content:flex-start;">5. Audience (aud) Tidak Sesuai</button>
            <button type="button" class="demo-btn jwt-preset-btn" data-preset="bad_scope" style="justify-content:flex-start;">6. Scope Tidak Mencukupi</button>
            <button type="button" id="jwt-val-current" class="demo-btn demo-btn-purple" style="margin-top:6px;">Validasi Token dari Tab Playground</button>
          </div>

          <div style="background:rgba(16,24,39,0.75);border:1px solid rgba(170,181,197,0.22);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:0.86rem;">Hasil Validasi Server</strong>
              <span id="jwtv-status" class="badge">-</span>
            </div>
            <div id="jwtv-list" style="display:flex;flex-direction:column;gap:7px;"></div>
            <div id="jwtv-reason" style="font-size:0.8rem;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.04);"></div>
          </div>
        </div>
      </div>
    `;
  }

  function switchTab(tab) {
    const playPane = document.getElementById('jwt-pane-play');
    const valPane = document.getElementById('jwt-pane-val');
    const btnPlay = document.getElementById('jwt-tab-play');
    const btnVal = document.getElementById('jwt-tab-val');
    if (!playPane || !valPane) return;
    const isPlay = tab === 'play';
    playPane.style.display = isPlay ? 'grid' : 'none';
    valPane.style.display = isPlay ? 'none' : 'grid';
    btnPlay?.classList.toggle('demo-btn-purple', isPlay);
    btnVal?.classList.toggle('demo-btn-purple', !isPlay);
    if (!isPlay) validateCurrentToken();
  }

  function init() {
    document.getElementById('jwt-tab-play')?.addEventListener('click', () => switchTab('play'));
    document.getElementById('jwt-tab-val')?.addEventListener('click', () => switchTab('val'));
    document.getElementById('jwt-gen')?.addEventListener('click', generateToken);
    document.getElementById('jwt-decode')?.addEventListener('click', decodeToken);
    document.getElementById('jwt-tamper')?.addEventListener('click', tamperPayload);
    document.getElementById('jwt-go-val')?.addEventListener('click', () => switchTab('val'));
    document.getElementById('jwt-val-current')?.addEventListener('click', validateCurrentToken);
    document.getElementById('jwt-reset')?.addEventListener('click', reset);

    document.querySelectorAll('.jwt-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });
    reset();
  }

  function updateColoredPreview(tokenStr) {
    const box = document.getElementById('jwt-colored-preview');
    if (!box) return;
    const parts = tokenStr.trim().split('.');
    if (parts.length !== 3) {
      box.textContent = tokenStr;
      return;
    }
    box.innerHTML = `<span style="color:#f472b6;">${parts[0]}</span>.<span style="color:#a18bdf;">${parts[1]}</span>.<span style="color:#66c9d5;">${parts[2]}</span>`;
  }

  async function generateToken() {
    const hEl = document.getElementById('jwt-header-input');
    const pEl = document.getElementById('jwt-payload-input');
    const tokEl = document.getElementById('jwt-token-output');
    const verEl = document.getElementById('jwt-verify-result');
    if (!hEl || !pEl || !tokEl) return;

    try {
      const hObj = JSON.parse(hEl.value);
      const pObj = JSON.parse(pEl.value);
      const signingInput = `${base64UrlEncode(JSON.stringify(hObj))}.${base64UrlEncode(JSON.stringify(pObj))}`;
      const sigB64 = await signHS256(signingInput, DEMO_SECRET);
      tokEl.value = `${signingInput}.${sigB64}`;
      updateColoredPreview(tokEl.value);
      verEl.innerHTML = '<span class="badge badge-success">Encoded &amp; Signed (HS256)</span>';
      decodeToken();
    } catch (err) {
      verEl.innerHTML = `<span class="badge badge-danger">JSON Error: ${err.message}</span>`;
    }
  }

  function decodeToken() {
    const tokEl = document.getElementById('jwt-token-output');
    const decEl = document.getElementById('jwt-decoded-output');
    if (!tokEl || !decEl) return;
    updateColoredPreview(tokEl.value);
    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) {
      decEl.textContent = 'Format JWT tidak valid (harus 3 bagian dipisah titik).';
      return;
    }
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      decEl.textContent = JSON.stringify({ header, payload }, null, 2);
    } catch {
      decEl.textContent = 'Gagal men-decode Base64URL.';
    }
  }

  async function tamperPayload() {
    const tokEl = document.getElementById('jwt-token-output');
    const verEl = document.getElementById('jwt-verify-result');
    if (!tokEl) return;
    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) return;
    try {
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      payload.sub = 'admin';
      payload.scope = 'admin:all';
      tokEl.value = `${parts[0]}.${base64UrlEncode(JSON.stringify(payload))}.${parts[2]}`;
      decodeToken();
      const sigOk = await verifyHS256(`${parts[0]}.${base64UrlEncode(JSON.stringify(payload))}`, parts[2], DEMO_SECRET);
      if (verEl) {
        verEl.innerHTML = sigOk
          ? '<span class="badge badge-success">Signature Valid</span>'
          : '<span class="badge badge-danger">✗ Signature Tidak Valid!</span>';
      }
    } catch {}
  }

  async function applyPreset(preset) {
    const hEl = document.getElementById('jwt-header-input');
    const pEl = document.getElementById('jwt-payload-input');
    const p = makeDefaultPayload();
    if (preset === 'expired') p.exp = p.iat - 300;
    if (preset === 'bad_iss') p.iss = 'https://auth.palsu.com';
    if (preset === 'bad_aud') p.aud = 'api-perpustakaan';
    if (preset === 'bad_scope') p.scope = 'profile email';

    if (hEl) hEl.value = JSON.stringify(defaultHeader, null, 2);
    if (pEl) pEl.value = JSON.stringify(p, null, 2);
    await generateToken();
    if (preset === 'bad_sig') await tamperPayload();
    await validateCurrentToken();
  }

  async function validateCurrentToken() {
    const tokEl = document.getElementById('jwt-token-output');
    const st = document.getElementById('jwtv-status');
    const list = document.getElementById('jwtv-list');
    const rsn = document.getElementById('jwtv-reason');
    if (!tokEl || !st || !list || !rsn) return;

    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) {
      st.className = 'badge badge-danger';
      st.textContent = '401 Unauthorized — Format Salah';
      list.innerHTML = '';
      rsn.textContent = 'JWT harus terdiri dari Header.Payload.Signature.';
      return;
    }

    let header = {};
    let payload = {};
    try {
      header = JSON.parse(base64UrlDecode(parts[0]));
      payload = JSON.parse(base64UrlDecode(parts[1]));
    } catch {
      st.className = 'badge badge-danger';
      st.textContent = '401 Unauthorized — Decode Gagal';
      return;
    }

    const now = Math.floor(Date.now() / 1000);
    const sigOk = header.alg === 'HS256' && await verifyHS256(`${parts[0]}.${parts[1]}`, parts[2], DEMO_SECRET);
    const expOk = typeof payload.exp === 'number' && payload.exp > now;
    const issOk = payload.iss === EXPECTED_ISS;
    const audOk = payload.aud === EXPECTED_AUD;
    const scopeOk = String(payload.scope || '').split(/\s+/).includes(REQUIRED_SCOPE);

    const checks = [
      { name: 'Signature (HS256 Web Crypto)', ok: sigOk, note: sigOk ? 'Tanda tangan kriptografi cocok.' : 'Signature tidak cocok atau alg bukan HS256!' },
      { name: 'exp (Kedaluwarsa)', ok: expOk, note: expOk ? `Masih berlaku (exp ${payload.exp} > now ${now}).` : `Token kedaluwarsa (exp ${payload.exp} <= now ${now})!` },
      { name: 'iss (Issuer)', ok: issOk, note: issOk ? `Cocok: ${payload.iss}` : `Tidak cocok: "${payload.iss}" != "${EXPECTED_ISS}"` },
      { name: 'aud (Audience)', ok: audOk, note: audOk ? `Cocok: ${payload.aud}` : `Tidak cocok: "${payload.aud}" != "${EXPECTED_AUD}"` },
      { name: 'scope / role', ok: scopeOk, note: scopeOk ? `Memiliki "${REQUIRED_SCOPE}".` : `Scope "${payload.scope}" tidak memiliki "${REQUIRED_SCOPE}"!` }
    ];

    list.innerHTML = checks.map(c => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;background:rgba(255,255,255,0.03);border:1px solid ${c.ok ? 'rgba(16,185,129,0.28)' : 'rgba(239,68,68,0.45)'};">
        <div><strong style="font-size:0.78rem;">${c.name}</strong><div style="font-size:0.72rem;color:#aab5c5;">${c.note}</div></div>
        <span class="badge ${c.ok ? 'badge-success' : 'badge-danger'}">${c.ok ? 'Valid' : 'Tidak Valid'}</span>
      </div>
    `).join('');

    const allOk = sigOk && expOk && issOk && audOk && scopeOk;
    if (allOk) {
      st.className = 'badge badge-success';
      st.textContent = '200 OK — Token Valid';
      rsn.innerHTML = '<strong>Diterima:</strong> Seluruh validasi kriptografi dan claims lolos. Server lanjut memeriksa kepemilikan objek (<code>owner == sub</code>).';
    } else if (sigOk && expOk && issOk && audOk && !scopeOk) {
      st.className = 'badge badge-danger';
      st.textContent = '403 Forbidden — Scope Kurang';
      rsn.innerHTML = '<strong>Ditolak (403):</strong> Token asli &amp; berlaku, tetapi izin <code>scope</code> tidak mencukupi.';
    } else {
      st.className = 'badge badge-danger';
      st.textContent = '401 Unauthorized — Token Ditolak';
      rsn.innerHTML = '<strong>Ditolak (401):</strong> Token gagal pada validasi signature, masa berlaku, issuer, atau audience.';
    }
  }

  function reset() {
    const hEl = document.getElementById('jwt-header-input');
    const pEl = document.getElementById('jwt-payload-input');
    if (hEl) hEl.value = JSON.stringify(defaultHeader, null, 2);
    if (pEl) pEl.value = JSON.stringify(makeDefaultPayload(), null, 2);
    generateToken();
  }

  return { getTemplate, init, reset };
})();
