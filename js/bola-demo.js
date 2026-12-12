// ==========================================================================
// DEMO A: API SECURITY & BOLA (Khatarina /api/invoices/101 vs Arya /api/invoices/102)
// ==========================================================================

window.BolaDemo = (function () {
  const invoicesDb = {
    101: { id: 101, owner: 'khatarina', ownerName: 'Khatarina', item: 'Tagihan UKT - Semester 5', amount: 3500000, status: 'Belum Lunas' },
    102: { id: 102, owner: 'arya', ownerName: 'Arya', item: 'Tagihan UKT - Semester 5', amount: 3500000, status: 'Belum Lunas' },
    103: { id: 103, owner: 'anggun', ownerName: 'Anggun', item: 'Tagihan Praktikum', amount: 750000, status: 'Lunas' }
  };

  function getTemplate() {
    return `
      <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:18px;">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.2);border-radius:12px;padding:14px;">
            <div style="font-size:0.8rem;font-weight:700;color:#fb923c;margin-bottom:10px;">1. Konfigurasi Request (Aplikasi Kampus)</div>
            <label style="display:block;font-size:0.78rem;color:#94a3b8;margin-bottom:4px;">Pengguna yang sedang login:</label>
            <select id="bola-user" class="demo-select" style="margin-bottom:10px;">
              <option value="khatarina">Khatarina (sub: "khatarina", pemilik invoice 101)</option>
              <option value="arya">Arya (sub: "arya", pemilik invoice 102)</option>
              <option value="guest">Belum Login (Tanpa Token)</option>
            </select>

            <label style="display:block;font-size:0.78rem;color:#94a3b8;margin-bottom:4px;">ID Invoice yang diminta (<code>/api/invoices/:id</code>):</label>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
              <input id="bola-order-id" type="number" class="demo-input" value="102" min="100" max="999" />
              <button type="button" class="demo-btn" id="bola-pick-101">101 (Andi)</button>
              <button type="button" class="demo-btn" id="bola-pick-102">102 (Sari)</button>
            </div>

            <label style="display:block;font-size:0.78rem;color:#94a3b8;margin-bottom:4px;">Mode Keamanan Server:</label>
            <select id="bola-mode" class="demo-select" style="margin-bottom:12px;">
              <option value="vulnerable">Mode Rentan (Hanya cek sudah login)</option>
              <option value="secure">Mode Aman (Cek owner == req.user.sub)</option>
            </select>

            <div style="display:flex;gap:8px;">
              <button type="button" id="bola-send" class="demo-btn demo-btn-orange" style="flex:1;">Kirim Request</button>
              <button type="button" id="bola-reset" class="demo-btn">Reset</button>
            </div>
          </div>

          <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(148,163,184,0.16);border-radius:12px;padding:12px;">
            <div style="font-size:0.78rem;font-weight:700;color:#cbd5e1;margin-bottom:6px;">Daftar Tagihan di Database Kampus:</div>
            <div style="font-size:0.76rem;color:#94a3b8;line-height:1.6;">
              • <code>101</code> — Milik <strong>Andi</strong> (UKT Sem 5: Rp 3.500.000)<br>
              • <code>102</code> — Milik <strong>Sari</strong> (UKT Sem 5: Rp 3.500.000)<br>
              • <code>103</code> — Milik <strong>Budi</strong> (Praktikum: Rp 750.000)
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;">
          <div>
            <div style="font-size:0.76rem;color:#94a3b8;margin-bottom:4px;">HTTP Request:</div>
            <pre id="bola-req-preview" class="demo-code-box"></pre>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <span style="font-size:0.76rem;color:#94a3b8;">Pemeriksaan Server &amp; HTTP Response:</span>
              <span id="bola-status" class="badge">IDLE</span>
            </div>
            <div id="bola-backend-check" style="font-size:0.78rem;background:rgba(15,27,53,0.9);border:1px solid rgba(148,163,184,0.2);border-radius:8px;padding:9px 12px;margin-bottom:8px;"></div>
            <pre id="bola-res-json" class="demo-code-box"></pre>
          </div>
          <div id="bola-verdict" style="font-size:0.8rem;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.04);border:1px solid rgba(148,163,184,0.2);"></div>
        </div>
      </div>
    `;
  }

  function init() {
    document.getElementById('bola-send')?.addEventListener('click', runRequest);
    document.getElementById('bola-reset')?.addEventListener('click', reset);
    document.getElementById('bola-pick-101')?.addEventListener('click', () => {
      const inp = document.getElementById('bola-order-id');
      if (inp) inp.value = '101';
      runRequest();
    });
    document.getElementById('bola-pick-102')?.addEventListener('click', () => {
      const inp = document.getElementById('bola-order-id');
      if (inp) inp.value = '102';
      runRequest();
    });
    reset();
  }

  function runRequest() {
    const user = document.getElementById('bola-user')?.value || 'khatarina';
    const displayName = Object.values(invoicesDb).find((invoice) => invoice.owner === user)?.ownerName || user;
    const invId = parseInt(document.getElementById('bola-order-id')?.value || '102', 10);
    const mode = document.getElementById('bola-mode')?.value || 'vulnerable';

    const reqBox = document.getElementById('bola-req-preview');
    const checkBox = document.getElementById('bola-backend-check');
    const statusBadge = document.getElementById('bola-status');
    const resBox = document.getElementById('bola-res-json');
    const verdictBox = document.getElementById('bola-verdict');
    if (!reqBox) return;

    const authHeader = user === 'guest'
      ? '(Tidak ada header Authorization)'
      : `Authorization: Bearer eyJhbGciOi... (sub="${user}")`;

    reqBox.textContent = `GET /api/invoices/${invId} HTTP/1.1\nHost: api.kampus.id\n${authHeader}`;

    if (user === 'guest') {
      checkBox.innerHTML = `<span class="text-coral">✗ Langkah 1 (AuthN): Token tidak ditemukan / tidak valid.</span>`;
      statusBadge.className = 'badge badge-danger';
      statusBadge.textContent = '401 Unauthorized';
      resBox.textContent = JSON.stringify({ error: 'unauthorized', message: 'Token login diperlukan.' }, null, 2);
      verdictBox.innerHTML = `<strong class="text-coral">401 Unauthorized:</strong> Pengguna belum login sehingga ditolak pada tahap Autentikasi.`;
      return;
    }

    const inv = invoicesDb[invId];
    if (!inv) {
      checkBox.innerHTML = `<span class="text-emerald">✓ AuthN: Token valid (${displayName})</span><br><span class="text-amber">• Invoice #${invId} tidak ada di database.</span>`;
      statusBadge.className = 'badge badge-warn';
      statusBadge.textContent = '404 Not Found';
      resBox.textContent = JSON.stringify({ error: 'not_found' }, null, 2);
      verdictBox.innerHTML = `Coba ID <strong>101</strong> (Khatarina) atau <strong>102</strong> (Arya).`;
      return;
    }

    const isOwner = inv.owner === user;
    if (mode === 'vulnerable') {
      checkBox.innerHTML = `
        <div class="text-emerald">✓ AuthN: Token valid (sub = "${user}")</div>
        <div class="text-coral">✗ AuthZ Objek: DILEWATI! Query: db.invoice.findById(${invId})</div>
      `;
      statusBadge.className = 'badge badge-success';
      statusBadge.textContent = '200 OK';
      resBox.textContent = JSON.stringify({ id: inv.id, owner: inv.owner, item: inv.item, amount: inv.amount }, null, 2);
      verdictBox.innerHTML = isOwner
        ? `<strong class="text-emerald">Akses Milik Sendiri:</strong> ${displayName} melihat tagihannya sendiri, tetapi endpoint tetap rentan jika ID diubah ke 102.`
        : `<strong class="text-coral">BOLA TERJADI!</strong> ${displayName} berhasil membuka tagihan milik <strong>${inv.ownerName}</strong> dengan <code>200 OK</code> karena server hanya mengecek "sudah login?" tanpa memeriksa <code>owner == sub</code>.`;
    } else {
      if (isOwner) {
        checkBox.innerHTML = `
          <div class="text-emerald">✓ AuthN: Token valid (sub = "${user}")</div>
          <div class="text-emerald">✓ AuthZ Objek: owner ("${inv.owner}") == req.user.sub ("${user}") → Cocok!</div>
        `;
        statusBadge.className = 'badge badge-success';
        statusBadge.textContent = '200 OK';
        resBox.textContent = JSON.stringify({ id: inv.id, owner: inv.owner, item: inv.item, amount: inv.amount }, null, 2);
        verdictBox.innerHTML = `<strong class="text-emerald">AMAN (200 OK):</strong> Pemilik objek cocok dengan <code>sub</code> di token.`;
      } else {
        checkBox.innerHTML = `
          <div class="text-emerald">✓ AuthN: Token valid (sub = "${user}")</div>
          <div class="text-coral">✗ AuthZ Objek: owner ("${inv.owner}") != req.user.sub ("${user}") → Ditolak!</div>
        `;
        statusBadge.className = 'badge badge-danger';
        statusBadge.textContent = '403 Forbidden';
        resBox.textContent = JSON.stringify({ error: 'forbidden', message: 'Anda tidak berhak mengakses invoice ini.' }, null, 2);
        verdictBox.innerHTML = `<strong class="text-emerald">BOLA DICEGAH (403 Forbidden):</strong> Mode aman memverifikasi kepemilikan dari token (<code>req.user.sub</code>), sehingga ${displayName} tidak bisa membuka data ${inv.ownerName}.`;
      }
    }
  }

  function reset() {
    const u = document.getElementById('bola-user');
    const o = document.getElementById('bola-order-id');
    const m = document.getElementById('bola-mode');
    if (u) u.value = 'khatarina';
    if (o) o.value = '102';
    if (m) m.value = 'vulnerable';
    const req = document.getElementById('bola-req-preview');
    const chk = document.getElementById('bola-backend-check');
    const st = document.getElementById('bola-status');
    const res = document.getElementById('bola-res-json');
    const verd = document.getElementById('bola-verdict');
    if (req) req.textContent = 'GET /api/invoices/102 HTTP/1.1\nHost: api.kampus.id\nAuthorization: Bearer eyJhbGciOi... (sub="andi")';
    if (chk) chk.innerHTML = '<span class="text-soft">Klik "Kirim Request" untuk menguji akses Khatarina ke invoice 102 milik Arya.</span>';
    if (st) { st.className = 'badge'; st.textContent = 'IDLE'; }
    if (res) res.textContent = '{}';
    if (verd) verd.innerHTML = '<span class="text-soft">Bandingkan hasil Mode Rentan vs Mode Aman.</span>';
  }

  return { getTemplate, init, reset };
})();
