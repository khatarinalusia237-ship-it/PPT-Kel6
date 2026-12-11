// ==========================================================================
// SPEAKER NOTES DRAWER & DATA (23 SLIDES)
// ==========================================================================

window.SpeakerNotes = (function () {
  let isOpen = false;

  const notesData = [
    { duration: '1 menit', text: 'Slide 1 (Cover): Selamat datang pada presentasi Kelompok 6 Sistem Terdistribusi mengenai API Security, OAuth 2.0, dan JWT.' },
    { duration: '1.5 menit', text: 'Slide 2 (Pembukaan): Studi kasus nyata aplikasi kampus—Andi mengubah /api/invoices/101 menjadi 102 dan melihat tagihan Sari. Inilah BOLA (OWASP API1).' },
    { duration: '1 menit', text: 'Slide 3 (Pembatas Bagian 1): Pengenalan API Security dan 5 alasan mengapa keamanan API penting.' },
    { duration: '2 menit', text: 'Slide 4 (OWASP API Top 10): Peta 10 risiko keamanan API 2023. Fokus utama kita adalah API1 (BOLA), API2 (AuthN), API3, dan API5.' },
    { duration: '2 menit', text: 'Slide 5 (AuthN vs AuthZ): Bedakan Autentikasi (401) dan Otorisasi (403) dengan analogi HP. Klik tombol Demo AuthN vs AuthZ untuk simulasi.' },
    { duration: '1.5 menit', text: 'Slide 6 (BOLA): Penjelasan celah BOLA, contoh HTTP request/response rentan, serta contoh di domain rumah sakit & marketplace. Coba Simulasi BOLA.' },
    { duration: '2 menit', text: 'Slide 7 (Diagram Serangan BOLA): Urutan 8 langkah interaksi App Andi, API Server, dan Database. Perhatikan langkah ke-6 yang hilang.' },
    { duration: '2 menit', text: 'Slide 8 (Mitigasi BOLA): 6 cara pencegahan BOLA dan perbandingan kode Node.js/Express versi rentan vs versi aman (cek ownerId: req.user.sub).' },
    { duration: '1.5 menit', text: 'Slide 9 (Failure Scenario): Skenario skrip enumerasi ID 1..5000—apa yang gagal, dampak, cara mendeteksi, dan cara menangani.' },
    { duration: '1 menit', text: 'Slide 10 (Pembatas Bagian 2): Masuk ke OAuth 2.0—bagaimana aplikasi mendapat izin terbatas tanpa memegang password pengguna.' },
    { duration: '1.5 menit', text: 'Slide 11 (Istilah Kunci OAuth 2.0): Access token, Refresh token, Scope, Expiry, Authorization code, dan Redirect URI.' },
    { duration: '2 menit', text: 'Slide 12 (Empat Peran Utama): Resource Owner, Client, Authorization Server, Resource Server + analogi Login dengan Google & catatan OpenID Connect.' },
    { duration: '2.5 menit', text: 'Slide 13 (Authorization Code + PKCE): Diagram sequence 8 langkah. Klik "Mulai Simulasi PKCE" untuk melihat perpindahan request/response antaraktor.' },
    { duration: '2 menit', text: 'Slide 14 (Penerapan Web & Mobile): Arsitektur App Flutter/Web -> API Gateway -> Invoice Service -> Database, serta praktik aman di client.' },
    { duration: '1 menit', text: 'Slide 15 (Pembatas Bagian 3): Masuk ke JWT (JSON Web Token)—token ringkas yang bisa diverifikasi tanpa query database.' },
    { duration: '2 menit', text: 'Slide 16 (Struktur JWT): Tiga bagian dipisah titik: Header, Payload, Signature. Klik "Buka JWT Playground" untuk mencoba langsung.' },
    { duration: '1.5 menit', text: 'Slide 17 (JWT Claims): Penjelasan iss, sub, aud, scope, iat/nbf, exp, jti serta kaitannya dengan API Security.' },
    { duration: '1.5 menit', text: 'Slide 18 (Keamanan JWT): Base64 decode tanpa kunci! Bedakan JWS (signed) dan JWE (encrypted), serta data yang boleh vs jangan ditaruh di payload.' },
    { duration: '2 menit', text: 'Slide 19 (Validasi JWT): Checklist 6 pemeriksaan wajib di server dan perbandingan HS256 vs RS256/ES256. Coba Simulasi Validasi JWT.' },
    { duration: '2 menit', text: 'Slide 20 (Penyatuan 3 Materi): 6 langkah dari login hingga cek pemilik + benang merah dengan Message Queue, Pub/Sub, dan Event-Driven.' },
    { duration: '1.5 menit', text: 'Slide 21 (Trade-off): Manfaat, biaya/keterbatasan, dan alternatif untuk API Security, OAuth 2.0, dan JWT.' },
    { duration: '1 menit', text: 'Slide 22 (Simpulan): Tiga hal wajib diingat dan urutan aman: Autentikasi > Token (OAuth/JWT) > Validasi > Otorisasi per objek.' },
    { duration: '3 menit', text: 'Slide 23 (Kuis): Ajak audiens menjawab langsung 5 soal pilihan ganda (soal 2 dan 4 berbasis kasus) pada layar.' }
  ];

  function init() {
    const btnNotes = document.getElementById('btn-notes');
    const btnClose = document.getElementById('btn-notes-close');
    if (btnNotes) btnNotes.addEventListener('click', toggle);
    if (btnClose) btnClose.addEventListener('click', close);
  }

  function toggle() {
    isOpen = !isOpen;
    document.getElementById('notes-drawer')?.classList.toggle('open', isOpen);
    document.getElementById('btn-notes')?.classList.toggle('active', isOpen);
  }

  function close() {
    isOpen = false;
    document.getElementById('notes-drawer')?.classList.remove('open');
    document.getElementById('btn-notes')?.classList.remove('active');
  }

  function update(index) {
    const note = notesData[index];
    if (!note) return;
    const titleEl = document.getElementById('notes-slide-title');
    const durEl = document.getElementById('notes-duration');
    const bodyEl = document.getElementById('notes-content');
    if (titleEl) titleEl.textContent = `Slide ${index + 1} / ${notesData.length}`;
    if (durEl) durEl.textContent = `Est. ${note.duration}`;
    if (bodyEl) bodyEl.textContent = note.text;
  }

  return { init, toggle, close, update };
})();
