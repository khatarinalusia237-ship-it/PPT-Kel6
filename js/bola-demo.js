// ==========================================================================
// LIVE DEMO BOLA (Khatarina Order 101 vs Arya Order 102)
// ==========================================================================

window.BolaDemo = (function () {
  const ordersDb = {
    101: { orderId: 101, ownerId: 101, ownerName: "Khatarina", nama: "Khatarina", alamat: "Jl. Veteran 12", hp: "0813xxxx", item: "Paket Makan Siang" },
    102: { orderId: 102, ownerId: 102, ownerName: "Arya", nama: "Arya", alamat: "Jl. Ijen 7", hp: "0812xxxx", item: "Laptop Stand" }
  };

  function init() {
    const btnSend = document.getElementById('bola-send');
    const btnReset = document.getElementById('bola-reset');
    if (btnSend) btnSend.addEventListener('click', runRequest);
    if (btnReset) btnReset.addEventListener('click', reset);
    reset();
  }

  function runRequest() {
    const userSelect = document.getElementById('bola-user');
    const orderInput = document.getElementById('bola-order-id');
    const modeSelect = document.getElementById('bola-mode');

    const userId = parseInt(userSelect.value, 10);
    const userName = userId === 101 ? "Khatarina" : "Arya";
    const orderId = parseInt(orderInput.value, 10);
    const mode = modeSelect.value;

    const reqBox = document.getElementById('bola-req-preview');
    const checkBox = document.getElementById('bola-backend-check');
    const statusBadge = document.getElementById('bola-status');
    const resBox = document.getElementById('bola-res-json');
    const verdictBox = document.getElementById('bola-verdict');

    reqBox.textContent = `GET /api/orders/${orderId}\nAuthorization: Bearer token_${userName.toLowerCase()} (sub=${userId})`;

    const order = ordersDb[orderId];
    if (!order) {
      checkBox.innerHTML = `<span class="text-amber">1. Token valid (${userName}, sub=${userId})</span><br><span>2. Query DB: Order #${orderId} tidak ditemukan.</span>`;
      statusBadge.className = 'badge badge-danger';
      statusBadge.textContent = '404 Not Found';
      resBox.textContent = JSON.stringify({ error: "not_found" }, null, 2);
      verdictBox.innerHTML = `<span class="text-soft">Order tidak ditemukan. Coba ID <strong>101</strong> (Khatarina) atau <strong>102</strong> (Arya).</span>`;
      return;
    }

    const isOwner = order.ownerId === userId;

    if (mode === 'vulnerable') {
      checkBox.innerHTML = `
        <div class="text-emerald">✓ Token valid: ${userName} (sub: ${userId})</div>
        <div class="text-coral">✗ Query: SELECT * FROM orders WHERE id=${orderId} (Pemilik TIDAK dicek!)</div>
      `;
      statusBadge.className = 'badge badge-success';
      statusBadge.textContent = '200 OK';
      resBox.textContent = JSON.stringify({ nama: order.nama, alamat: order.alamat, hp: order.hp, item: order.item }, null, 2);

      if (!isOwner) {
        verdictBox.innerHTML = `<strong class="text-coral">BOLA TERJADI!</strong> ${userName} berhasil melihat data milik ${order.ownerName} dengan 200 OK karena otorisasi per objek hilang!`;
      } else {
        verdictBox.innerHTML = `<strong class="text-emerald">Akses Wajar:</strong> ${userName} mengakses pesanannya sendiri, namun endpoint ini tetap rentan bila ID diubah ke 102.`;
      }
    } else {
      if (isOwner) {
        checkBox.innerHTML = `
          <div class="text-emerald">✓ Token valid: ${userName} (sub: ${userId})</div>
          <div class="text-emerald">✓ Query: WHERE id=${orderId} AND user_id=${userId} (Cocok!)</div>
        `;
        statusBadge.className = 'badge badge-success';
        statusBadge.textContent = '200 OK';
        resBox.textContent = JSON.stringify({ nama: order.nama, alamat: order.alamat, hp: order.hp, item: order.item }, null, 2);
        verdictBox.innerHTML = `<strong class="text-emerald">AMAN:</strong> Kepemilikan objek valid (${order.ownerName}). Data dikembalikan.`;
      } else {
        checkBox.innerHTML = `
          <div class="text-emerald">✓ Token valid: ${userName} (sub: ${userId})</div>
          <div class="text-coral">✗ Query: WHERE id=${orderId} AND user_id=${userId} → 0 baris</div>
        `;
        statusBadge.className = 'badge badge-danger';
        statusBadge.textContent = '403 / 404 Ditolak';
        resBox.textContent = JSON.stringify({ error: "not_found", message: "Akses ditolak / objek bukan milik Anda." }, null, 2);
        verdictBox.innerHTML = `<strong class="text-emerald">TERLINDUNGI:</strong> Serangan BOLA dicegah! Sistem menolak akses ${userName} ke data ${order.ownerName} dan mencatat log enumerasi.`;
      }
    }
  }

  function reset() {
    const u = document.getElementById('bola-user');
    const o = document.getElementById('bola-order-id');
    const m = document.getElementById('bola-mode');
    if (u) u.value = '101';
    if (o) o.value = '102';
    if (m) m.value = 'vulnerable';
    const req = document.getElementById('bola-req-preview');
    const chk = document.getElementById('bola-backend-check');
    const st = document.getElementById('bola-status');
    const res = document.getElementById('bola-res-json');
    const verd = document.getElementById('bola-verdict');
    if (req) req.textContent = 'Klik "Kirim Request" untuk menguji GET /api/orders/102 sebagai Khatarina...';
    if (chk) chk.innerHTML = '<span class="text-soft">Menunggu request...</span>';
    if (st) { st.className = 'badge'; st.textContent = 'IDLE'; }
    if (res) res.textContent = '{}';
    if (verd) verd.innerHTML = '<span class="text-soft">Pilih akun, Order ID (101/102), dan mode (Rentan/Aman).</span>';
  }

  return { init, reset };
})();
