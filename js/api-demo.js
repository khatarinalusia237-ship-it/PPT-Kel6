// ==========================================================================
// DEMO: CARA KERJA API (GET, POST, PUT, DELETE)
// ==========================================================================

window.ApiDemo = (function () {
  let menuDb = [
    { id: 1, name: "Nasi Goreng Spesial", price: 18000 },
    { id: 2, name: "Es Teh Manis", price: 5000 }
  ];

  function init() {
    document.getElementById('api-btn-get')?.addEventListener('click', () => run('GET'));
    document.getElementById('api-btn-post')?.addEventListener('click', () => run('POST'));
    document.getElementById('api-btn-put')?.addEventListener('click', () => run('PUT'));
    document.getElementById('api-btn-del')?.addEventListener('click', () => run('DELETE'));
    document.getElementById('api-btn-reset')?.addEventListener('click', reset);
    reset();
  }

  function run(method) {
    const reqEl = document.getElementById('api-demo-req');
    const resEl = document.getElementById('api-demo-res');
    const descEl = document.getElementById('api-demo-desc');
    if (!reqEl || !resEl || !descEl) return;

    if (method === 'GET') {
      reqEl.textContent = `GET /api/menu HTTP/1.1\nHost: kantin.kel6.local`;
      resEl.textContent = JSON.stringify({ status: 200, data: menuDb }, null, 2);
      descEl.innerHTML = `<strong class="text-cyan">GET:</strong> Mengambil daftar menu dari server tanpa mengubah data di database.`;
    } else if (method === 'POST') {
      const newId = menuDb.length ? Math.max(...menuDb.map(m => m.id)) + 1 : 1;
      const newItem = { id: newId, name: "Mie Ayam Bakso", price: 15000 };
      menuDb.push(newItem);
      reqEl.textContent = `POST /api/menu HTTP/1.1\nContent-Type: application/json\n\n${JSON.stringify({ name: newItem.name, price: newItem.price }, null, 2)}`;
      resEl.textContent = JSON.stringify({ status: 201, message: "Menu ditambahkan", data: newItem }, null, 2);
      descEl.innerHTML = `<strong class="text-emerald">POST:</strong> Menambahkan data menu baru ke database (total item sekarang: ${menuDb.length}).`;
    } else if (method === 'PUT') {
      if (menuDb.length > 0) {
        menuDb[0].price = 20000;
        reqEl.textContent = `PUT /api/menu/${menuDb[0].id} HTTP/1.1\n\n{ "price": 20000 }`;
        resEl.textContent = JSON.stringify({ status: 200, message: "Harga diperbarui", data: menuDb[0] }, null, 2);
        descEl.innerHTML = `<strong class="text-blue">PUT:</strong> Memperbarui harga item pertama menjadi Rp 20.000.`;
      }
    } else if (method === 'DELETE') {
      if (menuDb.length > 1) {
        const removed = menuDb.pop();
        reqEl.textContent = `DELETE /api/menu/${removed.id} HTTP/1.1`;
        resEl.textContent = JSON.stringify({ status: 200, message: `Menu '${removed.name}' dihapus` }, null, 2);
        descEl.innerHTML = `<strong class="text-coral">DELETE:</strong> Menghapus item terakhir dari database (sisa item: ${menuDb.length}).`;
      } else {
        reqEl.textContent = `DELETE /api/menu/1 HTTP/1.1`;
        resEl.textContent = JSON.stringify({ status: 400, error: "Minimal sisakan 1 menu untuk demo" }, null, 2);
        descEl.innerHTML = `<span class="text-amber">Klik POST untuk menambah menu lagi sebelum menghapus.</span>`;
      }
    }
  }

  function reset() {
    menuDb = [
      { id: 1, name: "Nasi Goreng Spesial", price: 18000 },
      { id: 2, name: "Es Teh Manis", price: 5000 }
    ];
    const reqEl = document.getElementById('api-demo-req');
    const resEl = document.getElementById('api-demo-res');
    const descEl = document.getElementById('api-demo-desc');
    if (reqEl) reqEl.textContent = 'Pilih metode HTTP (GET, POST, PUT, DELETE) di atas...';
    if (resEl) resEl.textContent = '{}';
    if (descEl) descEl.innerHTML = '<span class="text-soft">Klik tombol metode HTTP untuk melihat bagaimana aplikasi berkomunikasi dengan API.</span>';
  }

  return { init, reset };
})();

