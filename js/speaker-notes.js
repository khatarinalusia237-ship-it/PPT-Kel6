// ==========================================================================
// SPEAKER NOTES DRAWER & DATA (35 SLIDES: API SECURITY -> OAUTH 2.0 -> JWT)
// ==========================================================================

window.SpeakerNotes = (function () {
  let isOpen = false;

  const notesData = [
    // Slide 1 — Cover
    { duration: "1 menit", text: "Selamat pagi/siang Bapak/Ibu dosen pengampu Ahsanun Naseh Khudori, M. Kom dan teman-teman. Kami dari Kelompok 6 Program Studi Informatika ITSK RS dr. Soepraoen Malang akan mempresentasikan Materi 2 Pertemuan 14: API Security, OAuth 2.0, dan JWT." },
    // Slide 2 — Capaian & Pokok Bahasan
    { duration: "1.5 menit", text: "Capaian pembelajaran kita hari ini adalah mengidentifikasi risiko API modern dan menjelaskan alur autentikasi serta otorisasi yang aman. Kita akan membahas 3 produk analisis berdasarkan OWASP API Top 10 2023 dan Microsoft Entra OAuth 2.0." },
    // Slide 3 — Peta Materi
    { duration: "1.5 menit", text: "Urutan materi kita hari ini sangat jelas: (1) API Security, (2) OAuth 2.0, lalu (3) JWT. Di bagian akhir kita gabungkan ketiganya dalam analisis dan kuis." },
    // Slide 4 — Pengenalan API & Demo Cara Kerja API
    { duration: "2 menit", text: "Sebelum masuk ke keamanan, mari pahami cara API bekerja dengan analogi restoran dan demo langsung. Klik tombol GET, POST, PUT, dan DELETE untuk melihat bagaimana aplikasi mengirim HTTP Request dan menerima JSON Response." },
    // Slide 5 — Masalah Nyata & CIA Triad
    { duration: "2 menit", text: "Klik tombol GET /api/orders/101 lalu GET /api/orders/102 pada demo. Token Khatarina valid, tapi server tidak memeriksa apakah order 102 milik Khatarina! Data Arya langsung bocor. Inilah BOLA." },
    // Slide 6 — AuthN vs AuthZ + Demo
    { duration: "2 menit", text: "Authentication menjawab 'Siapa kamu?' (gagal 401), sedangkan Authorization menjawab 'Boleh apa kamu?' (gagal 403). Jalankan demo di sebelah kanan: login sebagai user biasa lalu coba akses /admin." },
    // Slide 7 — OWASP API Top 10
    { duration: "2.5 menit", text: "Klik masing-masing kartu API1 sampai API10 untuk melihat pengertian, contoh kejadian, dan mitigasinya. Fokus utama kita adalah API1 (BOLA)." },
    // Slide 8 — BOLA Detail
    { duration: "2 menit", text: "ID objek bisa dimanipulasi di path, query, header, maupun body JSON. Ingat: GUID/UUID hanya mempersulit penebakan, bukan pengganti otorisasi." },
    // Slide 9 — Threat Scenario BOLA (Produk Analisis 1)
    { duration: "2 menit", text: "Ini Produk Analisis 1. Bandingkan alur kiri (API rentan yang langsung SELECT * WHERE id=102) dengan alur kanan (API aman yang memakai WHERE id=102 AND user_id=Khatarina)." },
    // Slide 10 — Live Demo BOLA
    { duration: "2.5 menit", text: "Jalankan Live Demo BOLA: pilih Khatarina (sub 101) dan masukkan Order ID 102 dalam Mode Rentan (hasil 200 OK data Arya bocor), lalu ubah ke Mode Aman (hasil 403/404 ditolak)." },
    // Slide 11 — Kode Rentan vs Aman
    { duration: "2 menit", text: "Lihat kode Node.js/Express: identitas user (req.user.sub) wajib diambil dari token terverifikasi, bukan dari input client." },
    // Slide 12 — API2, API3, API5
    { duration: "2 menit", text: "Bedakan ketiga level otorisasi: BOLA = objek (baris data), BOPLA/API3 = properti (field), BFLA/API5 = fungsi (endpoint)." },
    // Slide 13 — OAuth 2.0
    { duration: "2 menit", text: "Masuk Bagian 2: OAuth 2.0. Klik keempat komponen (Resource Owner, Client, Authorization Server, Resource Server). Ingat: OAuth menjawab 'boleh akses apa?', OpenID Connect (OIDC) menjawab 'siapa penggunanya?'." },
    // Slide 14 — Istilah Kunci + Demo Scope
    { duration: "2.5 menit", text: "Pahami 4 istilah kunci (Access Token, Refresh Token, Scope, Expiry) beserta analoginya, lalu uji Demo Scope di bawah: bandingkan akses Client A dan Client B." },
    // Slide 15 — Auth Code Flow + PKCE Demo
    { duration: "2.5 menit", text: "Jalankan demo PKCE step-by-step dengan tombol Next Step. Coba juga tombol 'Simulasi Verifier Salah' dan 'Simulasi State CSRF' untuk memahami fungsi pengamanannya." },
    // Slide 16 — Sequence Diagram Token Flow (Produk Analisis 2)
    { duration: "2 menit", text: "Ini Produk Analisis 2: 10 langkah lengkap dari pengguna klik Login sampai API memvalidasi signature, exp, iss, aud, scope, dan kepemilikan objek." },
    // Slide 17 — Demo Interaktif OAuth 2.0
    { duration: "2.5 menit", text: "Jalankan simulator OAuth 2.0: klik Mulai Proses, coba Tolak Izin (token tak terbit), lalu Reset dan pilih Setujui Izin hingga data Resource API diterima." },
    // Slide 18 — Token Lifecycle Demo
    { duration: "2.5 menit", text: "Uji siklus hidup token: klik Terbitkan Token, Percepat Waktu hingga EXPIRED, klik GET /orders (401), lalu klik Refresh dan coba juga tombol Revoke." },
    // Slide 19 — Web vs Mobile
    { duration: "2 menit", text: "Bandingkan penerapan di Web (Cookie HttpOnly + Secure + SameSite / pola BFF) dan Mobile (Browser sistem + Keychain/Keystore)." },
    // Slide 20 — JWT & Struktur
    { duration: "2 menit", text: "Masuk Bagian 3: JWT (RFC 7519). Jelaskan 3 bagian Header.Payload.Signature, sifat stateless, serta hubungan dengan OAuth 2.0." },
    // Slide 21 — JWT Bukan Enkripsi + Decoder
    { duration: "2.5 menit", text: "Klik tombol Decode Payload! Payload terbaca langsung tanpa kunci rahasia karena Base64URL bukan enkripsi. Jangan simpan password, KTP, atau PIN di payload JWS." },
    // Slide 22 — JWT Playground & Tampering
    { duration: "3 menit", text: "Jalankan JWT Playground (HS256 Web Crypto): Generate Token, klik Tamper Payload (role→admin), lalu lihat Verify Signature langsung gagal (Invalid Signature)." },
    // Slide 23 — Validasi & Penyimpanan JWT
    { duration: "2 menit", text: "Uji checklist validasi di kiri: matikan salah satu cek (misal Signature atau Scope) untuk melihat prinsip Fail Closed (401/403)." },
    // Slide 24 — Failure Scenario
    { duration: "2 menit", text: "Klik keempat skenario kegagalan (BOLA, Token Dicuri, Refresh Bocor, alg:none) untuk melihat dampak, deteksi, dan penanganannya." },
    // Slide 25 — Trade-off & Alternatif
    { duration: "2 menit", text: "Bahas trade-off arsitektur dan rekomendasi praktis: JWT pendek + refresh token revocable + validasi di gateway + cek kepemilikan di service." },
    // Slide 26 — Daftar Kontrol Mitigasi (Produk Analisis 3)
    { duration: "2 menit", text: "Ini Produk Analisis 3: checklist kontrol mitigasi interaktif yang bisa langsung dicentang dan dipakai di proyek." },
    // Slide 27 — Sintesis Dua Bacaan
    { duration: "1.5 menit", text: "Sintesis: OAuth 2.0 mengatur bagaimana izin diberikan dan dibawa; OWASP mengingatkan bahwa izin itu harus ditegakkan di setiap objek." },
    // Slide 28 — Benang Merah Materi 1 & 2 (EDA)
    { duration: "2 menit", text: "Hubungan Pertemuan 7 (EDA) dengan Pertemuan 14: klik 4 komponen (API Gateway, Broker, Consumer, DLQ). Consumer tetap wajib mencegah BOLA di jalur asinkron." },
    // Slide 29 — Dampak Arsitektur Kelompok
    { duration: "2 menit", text: "Perbandingan Sebelum vs Sesudah penerapan keamanan dan 4 pertanyaan refleksi untuk proyek kelompok." },
    // Slide 30 — Simpulan
    { duration: "1.5 menit", text: "Tiga pesan penutup: Login saja tidak cukup, OAuth 2.0 = akses terbatas lewat token, dan JWT ditandatangani bukan dienkripsi." },
    // Slide 31 — Kuis Interaktif
    { duration: "3 menit", text: "Kerjakan 5 soal kuis asli PDF secara interaktif dan bahas kunci jawabannya bersama kelas." },
    // Slide 32 — Kunci Jawaban Kuis
    { duration: "1.5 menit", text: "Ringkasan 5 kunci jawaban resmi dari PDF." },
    // Slide 33 — Referensi & Catatan AI
    { duration: "1 menit", text: "Slide ini memuat 15 referensi: panduan OWASP, standar RFC OAuth 2.0/JWT, pedoman NIST, satu makalah akademik, dan satu buku API security. Tautan sumber dapat dibuka langsung dari slide. Jelaskan bahwa AI hanya membantu penyusunan materi dan seluruh isi tetap perlu ditinjau kelompok." },
    // Slide 34 — Simulasi Terpadu
    { duration: "3 menit", text: "Ikuti alur login Authorization Code + PKCE, penerbitan token, validasi scope, lalu pemeriksaan kepemilikan objek. Pilih Khatarina dan Order 102 milik Arya: tanpa cek kepemilikan menghasilkan BOLA; dengan cek, akses ditolak meskipun token valid." },
    // Slide 35 — Pantun Penutup
    { duration: "1 menit", text: "Bacakan pantun penutup sebagai ucapan terima kasih kepada dosen pengampu dan teman-teman kelas yang telah menyimak presentasi.<br><br>Ke taman pagi memetik melati,<br>Pulangnya singgah membeli jamu.<br>Terima kasih dari lubuk hati,<br>Kepada dosen dan teman yang menyimak ilmu.<br><br>Burung merpati terbang berdua,<br>Hinggap sebentar di pohon jati.<br>Terima kasih kepada semua,<br>Telah menyimak sepenuh hati." }
  ];

  function init() {
    const btnNotes = document.getElementById('btn-notes');
    const btnClose = document.getElementById('btn-notes-close');
    if (btnNotes) btnNotes.addEventListener('click', toggle);
    if (btnClose) btnClose.addEventListener('click', close);
  }

  function toggle() {
    isOpen = !isOpen;
    const drawer = document.getElementById('notes-drawer');
    const btn = document.getElementById('btn-notes');
    if (drawer) drawer.classList.toggle('open', isOpen);
    if (btn) btn.classList.toggle('active', isOpen);
  }

  function close() {
    isOpen = false;
    const drawer = document.getElementById('notes-drawer');
    const btn = document.getElementById('btn-notes');
    if (drawer) drawer.classList.remove('open');
    if (btn) btn.classList.remove('active');
  }

  function update(slideIndex) {
    const note = notesData[slideIndex] || { duration: "1 menit", text: "" };
    const titleEl = document.getElementById('notes-slide-title');
    const durEl = document.getElementById('notes-duration');
    const contentEl = document.getElementById('notes-content');
    if (titleEl) titleEl.textContent = `Slide ${slideIndex + 1} / ${notesData.length}`;
    if (durEl) durEl.textContent = `Est. ${note.duration}`;
    if (contentEl) contentEl.innerHTML = `<p>${note.text}</p>`;
  }

  return { init, toggle, close, update };
})();
