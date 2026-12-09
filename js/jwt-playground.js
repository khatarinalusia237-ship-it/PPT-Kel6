// ==========================================================================
// SLIDE 23: JWT PLAYGROUND (Real HS256 via Web Crypto API)
// ==========================================================================

window.JwtPlayground = (function () {
  const DEMO_SECRET = "demo-secret-kelompok6-tidak-untuk-produksi";

  const defaultHeader = { alg: "HS256", typ: "JWT" };
  const defaultPayload = {
    sub: "101",
    name: "Salma",
    role: "user",
    iss: "api.kel6.local",
    iat: 1733700000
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

  function base64UrlDecode(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  async function signHS256(data, secret) {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );
    const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
    return base64UrlEncodeBytes(sig);
  }

  function init() {
    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };
    bind('jwt-gen', generateToken);
    bind('jwt-decode', decodeToken);
    bind('jwt-verify', verifyToken);
    bind('jwt-tamper', tamperPayload);
    bind('jwt-copy', copyToken);
    bind('jwt-reset', reset);
    reset();
  }

  async function generateToken() {
    const hEl = document.getElementById('jwt-header-input');
    const pEl = document.getElementById('jwt-payload-input');
    const tokEl = document.getElementById('jwt-token-output');
    const verEl = document.getElementById('jwt-verify-result');

    try {
      const hObj = JSON.parse(hEl.value);
      const pObj = JSON.parse(pEl.value);
      const hB64 = base64UrlEncode(JSON.stringify(hObj));
      const pB64 = base64UrlEncode(JSON.stringify(pObj));
      const signingInput = `${hB64}.${pB64}`;
      const sigB64 = await signHS256(signingInput, DEMO_SECRET);
      tokEl.value = `${signingInput}.${sigB64}`;
      verEl.innerHTML = '<span class="badge badge-success">Token Generated (HS256)</span>';
      decodeToken();
    } catch (err) {
      verEl.innerHTML = `<span class="badge badge-danger">JSON Error: ${err.message}</span>`;
    }
  }

  function decodeToken() {
    const tokEl = document.getElementById('jwt-token-output');
    const decEl = document.getElementById('jwt-decoded-output');
    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) {
      decEl.textContent = "Format JWT tidak valid (harus 3 bagian dipisah titik).";
      return;
    }
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      decEl.textContent = JSON.stringify({ header, payload }, null, 2);
    } catch (e) {
      decEl.textContent = "Gagal men-decode Base64URL.";
    }
  }

  async function verifyToken() {
    const tokEl = document.getElementById('jwt-token-output');
    const verEl = document.getElementById('jwt-verify-result');
    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) {
      verEl.innerHTML = '<span class="badge badge-danger">Format JWT Tidak Valid</span>';
      return;
    }
    const expectedSig = await signHS256(`${parts[0]}.${parts[1]}`, DEMO_SECRET);
    if (expectedSig === parts[2]) {
      verEl.innerHTML = '<span class="badge badge-success">✓ Signature Valid (Token Asli & Utuh)</span>';
    } else {
      verEl.innerHTML = '<span class="badge badge-danger">✗ Invalid Signature! Token Telah Dimodifikasi</span>';
    }
  }

  function tamperPayload() {
    const tokEl = document.getElementById('jwt-token-output');
    const parts = tokEl.value.trim().split('.');
    if (parts.length !== 3) return;
    try {
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      payload.role = "admin";
      const newPayloadB64 = base64UrlEncode(JSON.stringify(payload));
      // Keep old signature to simulate tampering without secret!
      tokEl.value = `${parts[0]}.${newPayloadB64}.${parts[2]}`;
      decodeToken();
      verifyToken();
    } catch (e) {}
  }

  function copyToken() {
    const tokEl = document.getElementById('jwt-token-output');
    if (tokEl && tokEl.value) {
      navigator.clipboard.writeText(tokEl.value).catch(() => {});
      const verEl = document.getElementById('jwt-verify-result');
      verEl.innerHTML = '<span class="badge">Token disalin ke clipboard</span>';
    }
  }

  function reset() {
    const hEl = document.getElementById('jwt-header-input');
    const pEl = document.getElementById('jwt-payload-input');
    if (hEl) hEl.value = JSON.stringify(defaultHeader, null, 2);
    if (pEl) pEl.value = JSON.stringify(defaultPayload, null, 2);
    generateToken();
  }

  return { init, reset };
})();

