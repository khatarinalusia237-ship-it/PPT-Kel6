// ==========================================================================
// DEMO 4: SCOPE PERMISSION SIMULATOR (SLIDE 30)
// ==========================================================================

window.ScopeDemo = (function () {
  const clients = {
    A: { name: "Client A (Aplikasi Profil)", scopes: ["profile:read"] },
    B: { name: "Client B (Aplikasi Toko)", scopes: ["profile:read", "orders:read"] }
  };

  function init() {
    document.getElementById('scope-req-profile')?.addEventListener('click', () => testEndpoint('profile:read', '/api/profile'));
    document.getElementById('scope-req-orders')?.addEventListener('click', () => testEndpoint('orders:read', '/api/orders'));
    document.getElementById('scope-req-write')?.addEventListener('click', () => testEndpoint('orders:write', '/api/orders (POST)'));
    document.getElementById('scope-reset')?.addEventListener('click', reset);
    reset();
  }

  function testEndpoint(requiredScope, endpoint) {
    const clientKey = document.getElementById('scope-client')?.value || 'A';
    const client = clients[clientKey];
    const allowed = client.scopes.includes(requiredScope);
    const out = document.getElementById('scope-result');
    if (!out) return;

    if (allowed) {
      out.innerHTML = `
        <div class="badge badge-success" style="margin-bottom:8px;">200 OK • Diizinkan</div>
        <div><strong>${client.name}</strong> meminta <code>${endpoint}</code></div>
        <div class="text-emerald" style="margin-top:6px;">✓ Scope <code>${requiredScope}</code> tersedia pada token. Data diberikan!</div>
      `;
    } else {
      out.innerHTML = `
        <div class="badge badge-danger" style="margin-bottom:8px;">403 Forbidden • Ditolak</div>
        <div><strong>${client.name}</strong> meminta <code>${endpoint}</code></div>
        <div class="text-coral" style="margin-top:6px;">✗ Insufficient Scope! Token hanya memiliki [${client.scopes.join(', ')}], tidak memiliki <code>${requiredScope}</code>.</div>
      `;
    }
  }

  function reset() {
    const out = document.getElementById('scope-result');
    if (out) out.innerHTML = '<span class="text-soft">Pilih Client lalu klik endpoint untuk menguji pembatasan Scope.</span>';
  }

  return { init, reset };
})();

