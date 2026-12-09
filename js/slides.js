// ==========================================================================
// 35 SLIDES — LENGKAP & TERSTRUKTUR:
// PEMBUKAAN (1-3) -> API SECURITY (4-12) -> OAUTH 2.0 (13-19) -> JWT (20-25) -> SINTESIS & KUIS (26-34) -> PENUTUP (35)
// ==========================================================================

window.SLIDES_DATA = [
  // SLIDE 1 — COVER
  {
    section: "PEMBUKAAN",
    theme: "api",
    title: "API Security, OAuth 2.0 & JWT",
    html: `
      <div class="legacy-cover">
        <div class="legacy-cover-topbar">
          <div class="legacy-cover-brand"><span class="legacy-brand-mark">✦</span><b>KELOMPOK 6</b></div>
          <div class="legacy-course">SISTEM TERDISTRIBUSI <span>/</span> API SECURITY</div>
          <div class="legacy-cover-count"><strong>01</strong><span>/</span><span>35</span></div>
        </div>
        <div class="legacy-cover-progress"><span></span></div>
        <div class="legacy-cover-stage">
          <img class="legacy-cover-photo" src="archive/legacy-presentation/background/background1.jpg" alt="" />
          <div class="legacy-cover-shade"></div>
          <div class="legacy-cover-copy">
            <p class="legacy-eyebrow"><span></span>MATA KULIAH SISTEM TERDISTRIBUSI</p>
            <h1>API <b>Security</b></h1>
            <p class="legacy-subtitle">OAuth 2.0 <span>·</span> JWT</p>
            <p class="legacy-team-heading">KELOMPOK 6 <i></i> ANGGOTA &amp; DOSEN PENGAMPU</p>
            <ol class="legacy-team-list">
              <li><span>01</span><b>Khatarina Lusia Ose         (24102033)</b></li>
              <li><span>02</span><b>Arya Anugrah Saputra        (24102027)</b></li>
              <li><span>03</span><b>Anggun Tri Pratiwi          (24102026)</b></li>
              <li><span>04</span><b>Salma Nurul Aliyah          (24102036)</b></li>
              <li><span>05</span><b>Dewi Nafiatul Khusnaini     (24102031)</b></li>
              <li><span>06</span><b>Veronica Ananda             (24102021)</b></li>
              <li><span>07</span><b>Devita Dwi Putri            (24102024)</b></li>
            </ol>
            <p class="legacy-lecturer"><span>DOSEN PENGAMPU</span><b>Ahsanun Naseh Khudori, S.Kom., M.Kom.</b></p>
            <button class="legacy-start" type="button" onclick="window.PresentationNav.goTo(1)">Mulai presentasi <span>→</span></button>
          </div>
          <div class="legacy-cover-caption"><span>API SECURITY</span><i></i><span>OAUTH 2.0</span><i></i><span>JWT</span></div>
        </div>
      </div>
    `
  },

  // SLIDE 2 — CAPAIAN DAN POKOK BAHASAN
  {
    section: "PEMBUKAAN",
    theme: "api",
    title: "Capaian dan Pokok Bahasan",
    html: `
      <div class="slide-header">
        <span class="badge">Apa yang harus bisa kamu jelaskan setelah materi ini</span>
        <h2 class="slide-title">Capaian dan Pokok Bahasan</h2>
      </div>
      <div class="split-equal learning-objectives-layout" style="flex:1; align-items:stretch;">
        <div class="learning-objectives-column" style="display:flex; flex-direction:column; gap:12px; justify-content:space-between;">
          <div class="glass-panel" style="padding:16px; border-left:4px solid var(--cyan); flex:1;">
            <strong class="text-cyan">Capaian pembelajaran</strong>
            <p class="text-soft" style="font-size:0.9rem; margin-top:6px;">Mengidentifikasi risiko API modern dan menjelaskan alur autentikasi serta otorisasi yang aman untuk aplikasi web/mobile.</p>
          </div>
          <div class="glass-panel" style="padding:16px; border-left:4px solid var(--emerald); flex:1;">
            <strong class="text-emerald">Produk analisis dalam dokumen ini</strong>
            <p class="text-soft" style="font-size:0.9rem; margin-top:6px;">1) Threat scenario BOLA 2) Sequence diagram token flow 3) Daftar kontrol mitigasi. Ditambah sintesis dua bacaan, benang merah dengan Materi 1, kuis, dan referensi.</p>
          </div>
          <div class="glass-panel" style="padding:16px; border-left:4px solid var(--violet); flex:1;">
            <strong class="text-violet">Dua bacaan yang dipakai</strong>
            <p class="text-soft" style="font-size:0.9rem; margin-top:6px;"><strong>Utama:</strong> OWASP API Security Top 10 – 2023.<br><strong>Pendamping:</strong> Microsoft Entra – Autentikasi dan otorisasi menggunakan OAuth 2.0.</p>
          </div>
        </div>
        <div class="learning-objectives-column" style="display:flex; flex-direction:column; gap:12px; justify-content:space-between;">
          <div class="glass-panel" style="padding:16px; flex:1;"><strong class="text-cyan">Pokok 1 — AuthN, AuthZ &amp; Token</strong><p class="text-soft" style="font-size:0.88rem; margin-top:4px;">Authentication vs authorization, access token, refresh token, scope, dan expiry.</p></div>
          <div class="glass-panel" style="padding:16px; flex:1;"><strong class="text-coral">Pokok 2 — Risiko BOLA</strong><p class="text-soft" style="font-size:0.88rem; margin-top:4px;">Risiko BOLA (Broken Object Level Authorization) dan validasi akses per objek.</p></div>
          <div class="glass-panel" style="padding:16px; flex:1;"><strong class="text-violet">Pokok 3 — OAuth 2.0 Flow</strong><p class="text-soft" style="font-size:0.88rem; margin-top:4px;">Alur login/token dari mobile/web ke authorization server dan API.</p></div>
          <div class="glass-panel" style="padding:16px; flex:1;"><strong class="text-emerald">Pokok 4 — Keamanan JWT</strong><p class="text-soft" style="font-size:0.88rem; margin-top:4px;">Mengapa JWT bukan enkripsi dan tidak boleh memuat data sensitif sembarangan.</p></div>
        </div>
      </div>
    `
  },

  // SLIDE 3 — PETA MATERI
  {
    section: "PEMBUKAAN",
    theme: "api",
    title: "Peta Materi: API Security → OAuth 2.0 → JWT",
    html: `
      <div class="slide-header">
        <span class="badge">Dari risiko, ke cara memberi izin, ke bentuk token</span>
        <h2 class="slide-title">Peta Materi (Urutan Pembelajaran)</h2>
      </div>
      <div class="grid-3 stagger" style="flex:1; align-items:stretch;">
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--cyan); display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <span class="badge">Bagian 1</span>
            <h3 class="text-cyan" style="margin:10px 0 8px;">1 · API Security</h3>
            <p class="text-soft" style="font-size:0.9rem;">Apa itu API, mengapa API diserang, prinsip CIA, Authentication vs Authorization, OWASP Top 10, fokus BOLA, dan validasi akses per objek.</p>
          </div>
          <div class="code-block" style="font-size:0.8rem; margin-top:12px;">Fokus: Melindungi endpoint &amp; kepemilikan data</div>
        </div>
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--violet); display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <span class="badge" style="color:var(--violet); border-color:var(--violet);">Bagian 2</span>
            <h3 class="text-violet" style="margin:10px 0 8px;">2 · OAuth 2.0</h3>
            <p class="text-soft" style="font-size:0.9rem;">Memberi akses terbatas tanpa membagikan password. 4 komponen, Authorization Code + PKCE, access/refresh token, scope, expiry, Web vs Mobile.</p>
          </div>
          <div class="code-block" style="font-size:0.8rem; margin-top:12px;">Fokus: Cara aplikasi memperoleh izin terbatas</div>
        </div>
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--emerald); display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <span class="badge badge-success">Bagian 3</span>
            <h3 class="text-emerald" style="margin:10px 0 8px;">3 · JWT</h3>
            <p class="text-soft" style="font-size:0.9rem;">Format token yang dibawa tiap request. Struktur Header.Payload.Signature, bukan enkripsi, validasi di backend, dan penyimpanan aman.</p>
          </div>
          <div class="code-block" style="font-size:0.8rem; margin-top:12px;">Fokus: Format token &amp; verifikasi integritas</div>
        </div>
      </div>
      <div class="glass-panel" style="padding:14px 18px; border-left:4px solid var(--amber); font-size:0.9rem;">
        <strong class="text-amber">Hubungan ketiganya:</strong> API Security adalah tujuan (melindungi API). OAuth 2.0 adalah kerangka otorisasi (cara aplikasi memperoleh izin terbatas). JWT adalah salah satu format token yang sering dipakai membawa izin itu. Token yang valid saja belum cukup: API tetap harus memeriksa hak akses pada setiap objek.
      </div>
    `
  },

  // ========================================================================
  // BAGIAN 1 — API SECURITY (SLIDE 4 - 12)
  // ========================================================================

  // SLIDE 4 — APA ITU API & DEMO CARA KERJA API
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "Pengenalan API & Demo Cara Kerja API",
    onMount: () => window.ApiDemo && window.ApiDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Penjelasan Dasar + Demo Interaktif</span>
        <h2 class="slide-title">Apa Itu API &amp; Bagaimana Aplikasi Berkomunikasi?</h2>
      </div>
      <div class="glass-panel" style="padding:12px 16px; font-size:0.86rem; display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
        <span><strong>Analogi Restoran:</strong> Pengguna = Pelanggan · Aplikasi = Pemesan · <strong class="text-cyan">API = Pelayan</strong> · Backend = Dapur · Database = Gudang Bahan</span>
        <span class="text-soft">Client mengirim <code>HTTP Request</code> → Server memproses → mengembalikan <code>JSON Response</code></span>
      </div>
      <div class="api-method-buttons">
        <button id="api-btn-get" class="btn btn-primary">GET /api/menu (Baca)</button>
        <button id="api-btn-post" class="btn btn-success">POST /api/menu (Tambah)</button>
        <button id="api-btn-put" class="btn">PUT /api/menu/1 (Ubah)</button>
        <button id="api-btn-del" class="btn btn-danger">DELETE /api/menu (Hapus)</button>
        <button id="api-btn-reset" class="btn">Reset</button>
      </div>
      <div class="split-equal" style="flex:1; min-height:0;">
        <div class="demo-panel"><div class="demo-label">HTTP Request dari Aplikasi</div><pre id="api-demo-req" class="code-block" style="flex:1; font-size:0.8rem;"></pre><div id="api-demo-desc" style="font-size:0.84rem;"></div></div>
        <div class="demo-panel"><div class="demo-label">HTTP Response JSON dari Server</div><pre id="api-demo-res" class="code-block" style="flex:1; font-size:0.8rem; overflow:auto;"></pre></div>
      </div>
    `
  },

  // SLIDE 5 — MASALAH NYATA: GEJALA YANG DILIHAT PENGGUNA + CIA TRIAD
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "Masalah Nyata & Prinsip CIA API Security",
    onMount: () => {
      const out = document.getElementById('h4-demo-out');
      document.getElementById('h4-btn-101')?.addEventListener('click', () => {
        if (out) out.innerHTML = `<span class="badge badge-success">200 OK (Milik Khatarina)</span><pre class="code-block" style="margin-top:6px;">{"orderId":101,"nama":"Khatarina","alamat":"Jl. Veteran 12"}</pre>`;
      });
      document.getElementById('h4-btn-102')?.addEventListener('click', () => {
        if (out) out.innerHTML = `<span class="badge badge-danger">200 OK (Milik ARYA! — BOLA!)</span><pre class="code-block" style="margin-top:6px;">{"nama":"Arya","alamat":"Jl. Ijen 7","hp":"0812xxxx"}</pre>`;
      });
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-danger">Tidak butuh hacker canggih, cukup mengubah satu angka</span>
        <h2 class="slide-title">Masalah Nyata: Gejala yang Dilihat Pengguna</h2>
      </div>
      <div class="split-equal" style="flex:1; min-height:0;">
        <div class="glass-panel" style="padding:14px; display:flex; flex-direction:column; gap:8px;">
          <div class="demo-label">Demo Klik: Khatarina Mengubah URL 101 → 102</div>
          <div style="display:flex; gap:8px;">
            <button id="h4-btn-101" class="btn btn-primary">GET /api/orders/101</button>
            <button id="h4-btn-102" class="btn btn-danger">GET /api/orders/102</button>
          </div>
          <div id="h4-demo-out" style="flex:1;"><pre class="code-block">GET /api/orders/101 → 200 OK (pesanan milik Khatarina)\nGET /api/orders/102 → 200 OK (pesanan milik ARYA!)\n{"nama":"Arya","alamat":"Jl. Ijen 7","hp":"0812xxxx"}</pre></div>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px; justify-content:space-between; font-size:0.84rem;">
          <div class="glass-panel" style="padding:12px; border-left:4px solid var(--coral);">
            <strong class="text-coral">Apa yang terjadi?</strong> Token Khatarina valid sehingga login berhasil (authentication ok). Tetapi server tidak bertanya: "Apakah pesanan 102 milik Khatarina?" (authorization per objek hilang). Inilah BOLA, risiko #1 OWASP API Top 10 – 2023.
          </div>
          <div class="glass-panel" style="padding:12px;">
            <strong>Gejala:</strong><br>
            • <strong>Pengguna:</strong> Data orang lain muncul, saldo/riwayat berubah, akun ter-takeover.<br>
            • <strong>Server:</strong> Satu akun panggil ID berurutan (101,102,103...); lonjakan 403/404.<br>
            • <strong>Bisnis:</strong> Kebocoran data pribadi, pelanggaran regulasi, hilang kepercayaan.
          </div>
          <div class="glass-panel" style="padding:10px 12px; border-left:4px solid var(--cyan);">
            <strong>3 Prinsip CIA:</strong> Confidentiality (kerahasiaan) · Integrity (keutuhan data) · Availability (layanan tetap tersedia).
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 6 — AUTHENTICATION VS AUTHORIZATION + DEMO
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "Authentication vs Authorization",
    onMount: () => window.AuthDemo && window.AuthDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Dua pertanyaan berbeda yang harus dijawab di setiap request</span>
        <h2 class="slide-title">Authentication vs Authorization (+ Demo Interaktif)</h2>
      </div>
      <div class="split-equal" style="font-size:0.82rem;">
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div class="glass-panel" style="padding:12px; border-top:3px solid var(--cyan);">
            <strong class="text-cyan">Authentication (AuthN): "Siapa kamu?"</strong> — Membuktikan identitas (password, OTP, biometrik, token valid). Gagal: <code>401 Unauthorized</code>. Analogi hotel: <strong>KTP di resepsionis</strong>.
          </div>
          <div class="glass-panel" style="padding:12px; border-top:3px solid var(--violet);">
            <strong class="text-violet">Authorization (AuthZ): "Boleh apa kamu?"</strong> — Menentukan hak akses (role, scope, kepemilikan data). Gagal: <code>403 Forbidden</code> (atau 404). Analogi hotel: <strong>Kartu kamar (305 vs 306)</strong>.
          </div>
          <div class="glass-panel" style="padding:10px 12px; border-left:4px solid var(--amber);">
            <strong>Kesalahan umum:</strong> menganggap "sudah login" berarti "boleh semua". Authentication tanpa authorization menghasilkan BOLA.
          </div>
        </div>
        <div class="demo-panel">
          <div class="demo-label">Demo: Simulasi Login (AuthN) &amp; Hak Akses (AuthZ)</div>
          <select id="auth-account" class="form-control">
            <option value="salma">Salma (Role: user biasa)</option>
            <option value="admin">Admin (Role: admin)</option>
          </select>
          <div style="display:flex; gap:8px;">
            <button id="auth-login-ok" class="btn btn-primary" style="flex:1;">Login Berhasil</button>
            <button id="auth-login-fail" class="btn btn-danger" style="flex:1;">Login Gagal (401)</button>
          </div>
          <div style="display:flex; gap:8px;">
            <button id="auth-open-profile" class="btn btn-success" style="flex:1;">Buka Profil</button>
            <button id="auth-open-admin" class="btn" style="flex:1;">Akses /admin</button>
            <button id="auth-reset" class="btn">Reset</button>
          </div>
          <div id="auth-status"></div>
          <div id="auth-result" class="glass-panel" style="padding:10px; font-size:0.84rem; flex:1;"></div>
        </div>
      </div>
    `
  },

  // SLIDE 7 — OWASP API SECURITY TOP 10 – 2023 (DEMO 10 KARTU)
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "OWASP API Security Top 10 – 2023",
    onMount: () => {
      const owasp = [
        { t: "API1 — Otorisasi Level Objek Rusak (BOLA)", d: "Endpoint menerima ID objek; cek otorisasi harus ada di setiap fungsi yang mengakses data lewat ID.", ex: "Contoh: Khatarina mengganti /orders/101 menjadi /orders/102 dan data Arya terbuka. Mitigasi: cek userId dari token di query." },
        { t: "API2 — Autentikasi Rusak", d: "Mekanisme autentikasi salah implementasi; penyerang mengambil token atau identitas pengguna lain.", ex: "Contoh: Brute force login tanpa rate limit atau JWT tidak diverifikasi. Mitigasi: MFA, rate limit, expiry pendek." },
        { t: "API3 — Otorisasi Tingkat Properti Objek Rusak (BOPLA)", d: "Gabungan data exposure berlebih dan mass assignment: tidak ada validasi otorisasi per properti.", ex: "Contoh: API kirim password_hash atau terima field role:'admin' dari body JSON. Mitigasi: Response DTO & allow-list properti." },
        { t: "API4 — Konsumsi Sumber Daya Tak Terbatas", d: "CPU, memori, bandwidth, biaya SMS/email tanpa batas: risiko DoS dan biaya membengkak.", ex: "Contoh: Spam request OTP atau upload file raksasa. Mitigasi: Rate limiting, kuota, dan batas ukuran payload." },
        { t: "API5 — Otorisasi Tingkat Fungsi Rusak (BFLA)", d: "Peran/hierarki rumit; fungsi admin dan reguler tidak dipisah, user biasa mengakses fungsi admin.", ex: "Contoh: User biasa memanggil DELETE /admin/users/5 dan berhasil. Mitigasi: Cek role/scope per endpoint, deny by default." },
        { t: "API6 — Akses Tanpa Batas ke Alur Bisnis Sensitif", d: "Alur seperti beli tiket/komentar dapat diotomatisasi berlebihan.", ex: "Contoh: Bot memborong habis tiket promo dalam hitungan detik. Mitigasi: Throttling, CAPTCHA, deteksi anomali." },
        { t: "API7 — Pemalsuan Permintaan Sisi Server (SSRF)", d: "API mengambil URI dari pengguna tanpa validasi, memaksa server meminta ke tujuan tak terduga.", ex: "Contoh: Input URL avatar diisi http://169.254.169.254/metadata. Mitigasi: Allow-list domain & blokir IP internal." },
        { t: "API8 — Miskonfigurasi Keamanan", d: "Konfigurasi kompleks terlewat atau tidak mengikuti praktik terbaik.", ex: "Contoh: Mode debug aktif di produksi atau CORS wildcard (*). Mitigasi: Hardening konfigurasi & header keamanan." },
        { t: "API9 — Pengelolaan Inventaris Tidak Tepat", d: "Endpoint/versi lama dan debug terbuka karena dokumentasi tidak terkini.", ex: "Contoh: API v1 yang tidak diamankan masih bisa diakses di /api/v1/users. Mitigasi: Inventarisasi API & nonaktifkan versi usang." },
        { t: "API10 — Konsumsi API Tidak Aman", d: "Terlalu percaya data API pihak ketiga; penyerang menyerang lewat layanan pihak ketiga.", ex: "Contoh: Respons webhook pihak ketiga langsung dieksekusi ke query DB. Mitigasi: Selalu validasi & sanitasi respons API luar." }
      ];
      const out = document.getElementById('owasp-detail');
      const show = (i) => {
        const item = owasp[i];
        if (out && item) out.innerHTML = `<strong class="text-cyan" style="font-size:1rem;">${item.t}</strong><p style="margin:6px 0;">${item.d}</p><div class="code-block" style="font-size:0.82rem;">${item.ex}</div>`;
      };
      document.querySelectorAll('.owasp-btn').forEach(b => b.addEventListener('click', () => show(parseInt(b.dataset.i, 10))));
      show(0);
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Daftar risiko API paling kritis (sumber bacaan utama)</span>
        <h2 class="slide-title">OWASP API Security Top 10 – 2023 (Klik Kartu)</h2>
      </div>
      <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:8px; font-size:0.78rem;">
        <button class="glass-panel owasp-btn" data-i="0" style="padding:10px; border-color:var(--coral);"><strong class="text-coral">API1</strong><br>BOLA</button>
        <button class="glass-panel owasp-btn" data-i="1" style="padding:10px;"><strong>API2</strong><br>Auth Rusak</button>
        <button class="glass-panel owasp-btn" data-i="2" style="padding:10px;"><strong>API3</strong><br>Properti Objek</button>
        <button class="glass-panel owasp-btn" data-i="3" style="padding:10px;"><strong>API4</strong><br>Resource</button>
        <button class="glass-panel owasp-btn" data-i="4" style="padding:10px;"><strong>API5</strong><br>Fungsi Rusak</button>
        <button class="glass-panel owasp-btn" data-i="5" style="padding:10px;"><strong>API6</strong><br>Alur Bisnis</button>
        <button class="glass-panel owasp-btn" data-i="6" style="padding:10px;"><strong>API7</strong><br>SSRF</button>
        <button class="glass-panel owasp-btn" data-i="7" style="padding:10px;"><strong>API8</strong><br>Miskonfigurasi</button>
        <button class="glass-panel owasp-btn" data-i="8" style="padding:10px;"><strong>API9</strong><br>Inventaris</button>
        <button class="glass-panel owasp-btn" data-i="9" style="padding:10px;"><strong>API10</strong><br>Konsumsi API</button>
      </div>
      <div id="owasp-detail" class="glass-panel" style="padding:16px; font-size:0.88rem; flex:1;"></div>
    `
  },

  // SLIDE 8 — BOLA: BROKEN OBJECT LEVEL AUTHORIZATION
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "BOLA: Broken Object Level Authorization",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-danger">API1:2023, risiko nomor satu</span>
        <h2 class="slide-title">BOLA: Definisi, Lokasi ID, Dampak, Deteksi &amp; Pencegahan</h2>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.86rem; flex:1;">
        <div class="glass-panel" style="padding:14px;"><strong class="text-coral">Definisi</strong><p class="text-soft" style="margin-top:6px;">API memaparkan endpoint yang memakai pengenal objek (ID). Tanpa pemeriksaan "apakah objek ini milik/boleh diakses user ini", penyerang cukup mengganti ID untuk mengakses data orang lain.</p></div>
        <div class="glass-panel" style="padding:14px;"><strong class="text-amber">Di mana ID bisa diganti?</strong><p class="text-soft" style="margin-top:6px;">Path (<code>/orders/102</code>), query (<code>?userId=7</code>), header, atau body JSON (<code>{"accountId":7}</code>). Semua input yang menunjuk objek harus diperiksa.</p></div>
        <div class="glass-panel" style="padding:14px;"><strong class="text-coral">Dampak &amp; Deteksi</strong><p class="text-soft" style="margin-top:6px;"><strong>Dampak:</strong> Pembocoran data, perubahan/penghapusan data orang lain, pengambilalihan akun.<br><strong>Deteksi:</strong> Satu akun mengakses banyak ID dalam waktu singkat, pola ID berurutan, lonjakan 403/404.</p></div>
        <div class="glass-panel" style="padding:14px;"><strong class="text-emerald">Pencegahan Inti</strong><p class="text-soft" style="margin-top:6px;">Otorisasi berbasis kebijakan di setiap fungsi yang menerima ID; ID identitas diambil dari token/sesi, bukan dari klien; pengujian otomatis di CI/CD.</p></div>
      </div>
      <div class="glass-panel" style="padding:12px 16px; border-left:4px solid var(--amber); font-size:0.86rem;">
        <strong>Catatan penting:</strong> ID acak (GUID/UUID) mempersulit penebakan, tetapi BUKAN pengganti pemeriksaan otorisasi. Menyembunyikan tombol di aplikasi tidak melindungi API karena penyerang memanggil API langsung.
      </div>
    `
  },

  // SLIDE 9 — THREAT SCENARIO BOLA: SEQUENCE DIAGRAM (PRODUK ANALISIS 1)
  {
    section: "BAGIAN 1 • PRODUK ANALISIS 1",
    theme: "api",
    title: "Threat Scenario BOLA: Sequence Diagram",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-danger">Skenario serangan dan perbaikannya (Produk Analisis 1)</span>
        <h2 class="slide-title">Threat Scenario BOLA: API Rentan vs API Aman</h2>
      </div>
      <div class="split-equal" style="font-size:0.82rem; flex:1;">
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--coral); display:flex; flex-direction:column; justify-content:space-between;">
          <strong class="text-coral" style="font-size:0.95rem;">API rentan (tanpa cek kepemilikan)</strong>
          <div style="display:grid; gap:6px; margin:8px 0;">
            <div>1. Penyerang (Khatarina) → API: <code>GET /orders/101 + Bearer(Khatarina)</code></div>
            <div>2. API → DB: <code>SELECT * WHERE id=101</code></div>
            <div>3. API → Khatarina: 200 pesanan Khatarina</div>
            <div>4. Khatarina mengganti ID: <code>GET /orders/102</code></div>
            <div>5. Token valid ✔ tapi pemilik tidak dicek</div>
            <div>6. API → DB: <code>SELECT * WHERE id=102</code></div>
            <div>7. DB → API: baris milik Arya</div>
            <div class="text-coral"><strong>8. API → Khatarina: 200 data Arya BOCOR</strong></div>
          </div>
        </div>
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--emerald); display:flex; flex-direction:column; justify-content:space-between;">
          <strong class="text-emerald" style="font-size:0.95rem;">API aman (cek per objek di query)</strong>
          <div style="display:grid; gap:6px; margin:8px 0;">
            <div>1. Khatarina → API: <code>GET /orders/102 + Bearer(Khatarina)</code></div>
            <div>2. Ambil <code>sub=Khatarina</code> dari token terverifikasi</div>
            <div>3. API → DB: <code>WHERE id=102 AND user_id=Khatarina</code></div>
            <div>4. DB → API: 0 baris</div>
            <div class="text-emerald"><strong>5. API → Khatarina: 404 / 403 tidak ditemukan</strong></div>
            <div>6. Catat log + alert pola enumerasi</div>
          </div>
          <div class="code-block" style="font-size:0.78rem;">Aset: data pesanan · Pelaku: pengguna sah · Celah: tidak ada otorisasi level objek · Dampak: kebocoran data pribadi.</div>
        </div>
      </div>
    `
  },

  // SLIDE 10 — LIVE DEMO BOLA (RENTAN VS AMAN — BUDI 101 VS SARI 102)
  {
    section: "BAGIAN 1 • DEMO INTERAKTIF BOLA",
    theme: "api",
    title: "Demo Interaktif BOLA: Rentan vs Aman",
    onMount: () => window.BolaDemo && window.BolaDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Simulasi Langsung Khatarina (101) &amp; Arya (102)</span>
        <h2 class="slide-title">Uji Coba Serangan BOLA &amp; Mitigasinya</h2>
      </div>
      <div class="bola-demo-layout" style="display:grid; grid-template-columns:0.9fr 1.1fr; gap:14px; flex:1; min-height:0;">
        <div class="demo-panel">
          <div class="demo-label">Konfigurasi Request</div>
          <select id="bola-user" class="form-control">
            <option value="101">Khatarina (sub: 101 • Pemilik Order 101)</option>
            <option value="102">Arya (sub: 102 • Pemilik Order 102)</option>
          </select>
          <input id="bola-order-id" type="number" class="form-control" value="102" placeholder="Masukkan Order ID (101 atau 102)" />
          <select id="bola-mode" class="form-control">
            <option value="vulnerable">Mode Rentan (Tanpa Cek Kepemilikan)</option>
            <option value="secure">Mode Aman (Cek Kepemilikan Objek)</option>
          </select>
          <div style="display:flex; gap:8px;">
            <button id="bola-send" class="btn btn-primary" style="flex:1;">Kirim Request</button>
            <button id="bola-reset" class="btn">Reset</button>
          </div>
          <div id="bola-verdict" class="glass-panel" style="padding:12px; font-size:0.84rem; margin-top:auto;"></div>
        </div>
        <div class="demo-panel">
          <div style="display:flex; justify-content:space-between; align-items:center;"><span class="demo-label">Pemeriksaan Backend</span><span id="bola-status" class="badge">IDLE</span></div>
          <pre id="bola-req-preview" class="code-block" style="font-size:0.78rem;"></pre>
          <div id="bola-backend-check" class="glass-panel" style="padding:10px; font-size:0.82rem;"></div>
          <pre id="bola-res-json" class="code-block" style="flex:1; font-size:0.78rem; overflow:auto;">{}</pre>
        </div>
      </div>
    `
  },

  // SLIDE 11 — VALIDASI AKSES PER OBJEK: KODE RENTAN VS AMAN
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "Validasi Akses per Objek: Kode Rentan vs Aman",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Contoh pseudo-code Node.js/Express (pola sama di framework lain)</span>
        <h2 class="slide-title">Validasi Akses per Objek: Kode Rentan vs Aman</h2>
      </div>
      <div class="split-equal" style="flex:1; align-items:stretch;">
        <pre class="code-block" style="font-size:0.8rem; border-color:var(--coral);">// RENTAN
app.get('/api/orders/:id', auth, async (req,res)=&gt;{
  const o = await db.orders.findById(req.params.id);
  // tidak ada cek pemilik!
  res.json(o);
});</pre>
        <pre class="code-block" style="font-size:0.8rem; border-color:var(--emerald);">// AMAN
app.get('/api/orders/:id', auth, async (req,res)=&gt;{
  const o = await db.orders.findOne({
    id: req.params.id,
    userId: req.user.sub // dari token, bukan request
  });
  if(!o) return res.status(404).json({error:'not_found'});
  res.json(o);
});</pre>
      </div>
      <div class="grid-3" style="font-size:0.82rem;">
        <div class="glass-panel" style="padding:12px;"><strong class="text-cyan">Prinsip:</strong> Deny by default. Identitas pemanggil (<code>sub</code>) diambil dari token terverifikasi, bukan dari body/query klien.</div>
        <div class="glass-panel" style="padding:12px;"><strong class="text-amber">403 atau 404?</strong> 404 tidak membocorkan keberadaan objek; 403 lebih eksplisit. Pilih satu kebijakan yang konsisten.</div>
        <div class="glass-panel" style="padding:12px;"><strong class="text-emerald">Uji otomatis:</strong> Tulis test: user A mencoba objek user B dan harus ditolak. Jalankan di CI/CD.</div>
      </div>
    `
  },

  // SLIDE 12 — RISIKO TERKAIT AUTENTIKASI DAN OTORISASI (API2, API3, API5)
  {
    section: "BAGIAN 1 • API SECURITY",
    theme: "api",
    title: "Risiko Terkait Autentikasi & Otorisasi (API2, API3, API5)",
    html: `
      <div class="slide-header">
        <span class="badge">Tiga risiko OWASP yang paling dekat dengan topik token</span>
        <h2 class="slide-title">API2, API3, dan API5 + Beda BOLA, BOPLA, BFLA</h2>
      </div>
      <div class="grid-3 stagger" style="flex:1; align-items:stretch;">
        <div class="glass-panel" style="padding:18px; border-top:4px solid var(--coral);">
          <h4 class="text-coral">API2 · Autentikasi Rusak</h4>
          <p class="text-soft" style="font-size:0.86rem; margin-top:8px;">Token bisa dicuri/ditebak, login tanpa batas percobaan, token tanpa expiry, JWT tidak diverifikasi.<br><br><strong>Mitigasi:</strong> Token acak/bertanda tangan, expiry pendek, rate limit login, MFA.</p>
        </div>
        <div class="glass-panel" style="padding:18px; border-top:4px solid var(--amber);">
          <h4 class="text-amber">API3 · Otorisasi Properti Rusak</h4>
          <p class="text-soft" style="font-size:0.86rem; margin-top:8px;">API mengirim properti berlebih (<code>password_hash</code> ikut terkirim) atau menerima properti yang tak boleh diubah (<code>role:"admin"</code> lewat body).<br><br><strong>Mitigasi:</strong> Response DTO, allow-list properti.</p>
        </div>
        <div class="glass-panel" style="padding:18px; border-top:4px solid var(--violet);">
          <h4 class="text-violet">API5 · Otorisasi Fungsi Rusak</h4>
          <p class="text-soft" style="font-size:0.86rem; margin-top:8px;">User biasa memanggil <code>DELETE /admin/users/5</code> dan berhasil.<br><br><strong>Mitigasi:</strong> Pisahkan fungsi admin, cek role/scope per endpoint, deny by default.</p>
        </div>
      </div>
      <div class="glass-panel" style="padding:14px; font-size:0.9rem; border-left:4px solid var(--cyan);">
        <strong>Beda BOLA, BOPLA, BFLA:</strong> objek (baris data) · properti (field) · fungsi (endpoint). Ketiganya masalah otorisasi di level berbeda.
      </div>
    `
  },

  // ========================================================================
  // BAGIAN 2 — OAUTH 2.0 (SLIDE 13 - 19)
  // ========================================================================

  // SLIDE 13 — OAUTH 2.0: MEMBERI AKSES TERBATAS
  {
    section: "BAGIAN 2 • OAUTH 2.0",
    theme: "oauth",
    title: "OAuth 2.0: Memberi Akses Terbatas",
    onMount: () => {
      const comps = {
        ro: "Pengguna (Resource Owner): Pemilik data yang menyetujui akses terbatas tanpa membagikan password-nya.",
        cl: "Aplikasi / Browser (Client): Aplikasi pihak ketiga atau web/mobile yang meminta izin mengakses API.",
        as: "Microsoft Entra ID (Authorization Server / IdP): Memverifikasi persetujuan pemilik lalu menerbitkan dan mencabut token.",
        rs: "API / Aplikasi web (Resource Server): Memvalidasi Bearer token dan memutuskan apakah data boleh diberikan."
      };
      const out = document.getElementById('oauth-comp-out');
      document.querySelectorAll('.oc-btn').forEach(b => b.addEventListener('click', () => { if (out) out.textContent = comps[b.dataset.c]; }));
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Sumber pendamping: Microsoft Entra, Autentikasi dan otorisasi menggunakan OAuth 2.0</span>
        <h2 class="slide-title">OAuth 2.0: Memberi Akses Terbatas (Klik Komponen)</h2>
      </div>
      <div class="split-equal" style="font-size:0.84rem;">
        <div class="glass-panel" style="padding:14px;"><strong class="text-violet">Apa itu OAuth 2.0:</strong> Protokol industri untuk otorisasi yang memungkinkan pengguna memberi akses terbatas ke sumber daya yang dilindungi, tanpa membagikan password. Dirancang bekerja dengan HTTP.</div>
        <div class="glass-panel" style="padding:14px;"><strong class="text-cyan">Masalah yang diselesaikan:</strong> Memisahkan peran klien dari pemilik sumber daya. Klien meminta akses; authorization server menerbitkan access token dengan persetujuan pemilik; klien memakainya di resource server.</div>
      </div>
      <div class="grid-4" style="font-size:0.8rem;">
        <button class="glass-panel oc-btn" data-c="ro" style="padding:12px;"><strong>Pengguna</strong><br>Resource Owner</button>
        <button class="glass-panel oc-btn" data-c="cl" style="padding:12px;"><strong>Aplikasi/Browser</strong><br>Client</button>
        <button class="glass-panel oc-btn" data-c="as" style="padding:12px;"><strong>Microsoft Entra ID</strong><br>Authorization Server / IdP</button>
        <button class="glass-panel oc-btn" data-c="rs" style="padding:12px;"><strong>API/Aplikasi web</strong><br>Resource Server</button>
      </div>
      <div id="oauth-comp-out" class="glass-panel" style="padding:12px 16px; font-size:0.86rem;">Klik komponen di atas untuk melihat peran &amp; komunikasinya.</div>
      <div class="glass-panel" style="padding:12px 16px; font-size:0.84rem; border-left:4px solid var(--violet);">
        <strong>Hubungan dengan OpenID Connect:</strong> OIDC adalah lapisan identitas (autentikasi) di atas OAuth 2.0. OAuth menjawab "aplikasi boleh mengakses apa?", OIDC menjawab "siapa penggunanya?".
      </div>
    `
  },

  // SLIDE 14 — ISTILAH KUNCI: TOKEN, SCOPE, EXPIRY + DEMO SCOPE
  {
    section: "BAGIAN 2 • OAUTH 2.0",
    theme: "oauth",
    title: "Istilah Kunci: Token, Scope, Expiry & Demo Scope",
    onMount: () => window.ScopeDemo && window.ScopeDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Dipakai di seluruh materi OAuth 2.0 dan JWT</span>
        <h2 class="slide-title">Access Token, Refresh Token, Scope, &amp; Expiry</h2>
      </div>
      <div class="grid-4" style="font-size:0.78rem;">
        <div class="glass-panel" style="padding:10px; border-top:3px solid var(--violet);"><strong>Access token (Tiket harian)</strong><br>Dibawa client (Bearer), umur pendek (menit).</div>
        <div class="glass-panel" style="padding:10px; border-top:3px solid var(--cyan);"><strong>Refresh token (Kartu member)</strong><br>Minta access token baru ke Auth Server; bisa revoke.</div>
        <div class="glass-panel" style="padding:10px; border-top:3px solid var(--emerald);"><strong>Scope (Zona izin)</strong><br>Batas izin (read:profile, write:orders); least privilege.</div>
        <div class="glass-panel" style="padding:10px; border-top:3px solid var(--amber);"><strong>Expiry (Jam hangus)</strong><br>Batasi dampak pencurian; lewat exp → 401.</div>
      </div>
      <div class="split-equal" style="flex:1; min-height:0;">
        <div class="demo-panel">
          <div class="demo-label">Demo Scope: Uji Pembatasan Izin</div>
          <select id="scope-client" class="form-control">
            <option value="A">Client A (Scope: profile:read)</option>
            <option value="B">Client B (Scope: profile:read, orders:read)</option>
          </select>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="scope-req-profile" class="btn btn-success">GET /profile</button>
            <button id="scope-req-orders" class="btn btn-primary">GET /orders</button>
            <button id="scope-req-write" class="btn btn-danger">POST /orders</button>
            <button id="scope-reset" class="btn">Reset</button>
          </div>
        </div>
        <div class="demo-panel" id="scope-result"></div>
      </div>
    `
  },

  // SLIDE 15 — AUTHORIZATION CODE FLOW + PKCE (DEMO 4)
  {
    section: "BAGIAN 2 • OAUTH 2.0",
    theme: "oauth",
    title: "Authorization Code Flow + PKCE",
    onMount: () => window.ExtraDemos && window.ExtraDemos.initPkceDemo(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Alur yang direkomendasikan untuk aplikasi web dan mobile</span>
        <h2 class="slide-title">Authorization Code Flow + PKCE (Demo Step-by-Step)</h2>
      </div>
      <div class="grid-4" style="font-size:0.78rem;">
        <div class="glass-panel" style="padding:10px;"><strong>1 Redirect</strong><br>Ke /authorize + client_id, scope, state, code_challenge.</div>
        <div class="glass-panel" style="padding:10px;"><strong>2 Login + izin</strong><br>User login &amp; setujui scope di Auth Server.</div>
        <div class="glass-panel" style="padding:10px;"><strong>3 Auth Code</strong><br>Kode sekali pakai ke redirect_uri.</div>
        <div class="glass-panel" style="padding:10px;"><strong>4 Tukar token</strong><br>POST /token + code_verifier → token.</div>
      </div>
      <div class="split-equal" style="font-size:0.78rem;">
        <pre class="code-block">code_verifier  = acak (43–128 karakter), disimpan client
code_challenge = BASE64URL( SHA256(code_verifier) )</pre>
        <div class="glass-panel" style="padding:10px;"><strong>Mengapa PKCE?</strong> Mobile/SPA tak bisa simpan secret. <code>state</code> cegah CSRF. Hindari Implicit Grant &amp; ROPC.</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="pkce-prev" class="btn">← Prev</button>
        <button id="pkce-next" class="btn btn-primary">Next Step →</button>
        <button id="pkce-bad-verifier" class="btn btn-danger">Simulasi Verifier Salah</button>
        <button id="pkce-bad-state" class="btn btn-danger">Simulasi State CSRF</button>
        <button id="pkce-reset" class="btn">Reset</button>
      </div>
      <div id="pkce-out" class="glass-panel" style="padding:12px; font-size:0.84rem; flex:1;"></div>
    `
  },

  // SLIDE 16 — SEQUENCE DIAGRAM TOKEN FLOW (PRODUK ANALISIS 2)
  {
    section: "BAGIAN 2 • PRODUK ANALISIS 2",
    theme: "oauth",
    title: "Sequence Diagram Token Flow: Login Web/Mobile",
    onMount: () => {
      const steps = [
        "1. Pengguna klik 'Login'.",
        "2. Aplikasi mengirim GET /authorize (client_id, scope, state, code_challenge).",
        "3. Authorization Server menampilkan halaman login dan persetujuan scope.",
        "4. Pengguna memasukkan kredensial dan memilih Izinkan.",
        "5. Server mengirim 302 redirect ?code=...&state=...",
        "6. Aplikasi mengirim POST /token (code, code_verifier).",
        "7. Server mengirim access_token (JWT) + refresh_token.",
        "8. Aplikasi mengirim GET /orders dengan Authorization: Bearer <access_token>.",
        "9. API memeriksa signature, exp, iss, aud, scope, dan KEPEMILIKAN objek.",
        "10. API mengirim 200 OK data atau 401/403."
      ];
      let i = 0;
      const box = document.getElementById('h14-step');
      const render = () => { if (box) box.textContent = steps[i]; };
      document.getElementById('h14-next')?.addEventListener('click', () => { if (i < steps.length - 1) { i++; render(); } });
      document.getElementById('h14-prev')?.addEventListener('click', () => { if (i > 0) { i--; render(); } });
      render();
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Dari login sampai API menjawab (Produk Analisis 2)</span>
        <h2 class="slide-title">Sequence Diagram Token Flow: 10 Langkah Lengkap</h2>
      </div>
      <div class="glass-panel" style="padding:18px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; text-align:center;">
          <div class="badge" style="justify-content:center;">Pengguna</div>
          <div class="badge" style="justify-content:center;">Aplikasi Web/Mobile</div>
          <div class="badge" style="justify-content:center;">Authorization Server</div>
          <div class="badge" style="justify-content:center;">API (Resource Server)</div>
        </div>
        <div id="h14-step" class="glass-panel" style="padding:20px; font-size:1.1rem; font-weight:700; text-align:center; border-color:var(--violet);"></div>
        <div style="display:flex; gap:10px;"><button id="h14-prev" class="btn">← Previous Step</button><button id="h14-next" class="btn btn-primary">Next Step →</button></div>
      </div>
    `
  },

  // SLIDE 17 — DEMO INTERAKTIF OAUTH 2.0 SIMULATOR
  {
    section: "BAGIAN 2 • DEMO INTERAKTIF OAUTH 2.0",
    theme: "oauth",
    title: "Demo Interaktif: OAuth 2.0 Simulator",
    onMount: () => window.OAuthDemo && window.OAuthDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Simulasi Login, Consent (Setujui / Tolak), Code &amp; Token</span>
        <h2 class="slide-title">Simulasi Alur OAuth 2.0</h2>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="oauth-start" class="btn btn-primary">Mulai Proses</button>
        <button id="oauth-approve" class="btn btn-success">Setujui Izin</button>
        <button id="oauth-deny" class="btn btn-danger">Tolak Izin</button>
        <button id="oauth-prev" class="btn">Previous</button>
        <button id="oauth-next" class="btn">Next</button>
        <button id="oauth-reset" class="btn">Reset</button>
      </div>
      <div class="glass-panel" style="padding:12px 16px;"><div id="oauth-status-text" style="font-size:0.92rem;"></div></div>
      <div class="grid-3" style="flex:1; min-height:0;">
        <div class="demo-panel"><div class="demo-label">Layar Persetujuan (Consent)</div><div id="oauth-consent-box" style="font-size:0.86rem;"></div></div>
        <div class="demo-panel"><div class="demo-label">Authorization Server</div><div>Auth Code:<br><code id="oauth-code-val" class="text-cyan">-</code></div><div>Access Token:<br><code id="oauth-token-val" class="text-emerald">-</code></div></div>
        <div class="demo-panel"><div class="demo-label">Resource API</div><pre id="oauth-api-res" class="code-block" style="flex:1; font-size:0.78rem;"></pre></div>
      </div>
    `
  },

  // SLIDE 18 — ACCESS TOKEN, REFRESH TOKEN, SCOPE, EXPIRY + DEMO LIFECYCLE
  {
    section: "BAGIAN 2 • OAUTH 2.0",
    theme: "oauth",
    title: "Perpanjangan Sesi: Access & Refresh Token Lifecycle",
    onMount: () => window.TokenDemo && window.TokenDemo.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Simulasi Token Kedaluwarsa, Refresh &amp; Pencabutan</span>
        <h2 class="slide-title">Siklus Hidup Access Token &amp; Refresh Token</h2>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="td-start" class="btn btn-primary">Terbitkan Token</button>
        <button id="td-accel" class="btn">Percepat Waktu (-5s)</button>
        <button id="td-req" class="btn">GET /orders</button>
        <button id="td-refresh" class="btn btn-success">POST /token (Refresh)</button>
        <button id="td-revoke" class="btn btn-danger">Revoke Refresh Token</button>
        <button id="td-reset" class="btn">Reset</button>
      </div>
      <div class="grid-3" style="flex:1; min-height:0;">
        <div class="demo-panel">
          <div class="demo-label">Status Token</div>
          <div style="display:flex; gap:10px; align-items:center;"><span id="td-status" class="badge">IDLE</span><span id="td-timer" class="mono" style="font-size:1.5rem; font-weight:800;">0s</span></div>
          <div class="text-soft" style="font-size:0.82rem;">Token: <code id="td-token-name">-</code></div>
        </div>
        <div class="demo-panel" style="grid-column:span 2;">
          <div class="demo-label">Respons API &amp; Alur Refresh</div>
          <div id="td-api-res" style="font-size:0.9rem;"></div>
          <div id="td-log" class="code-block" style="margin-top:auto; font-size:0.8rem;"></div>
        </div>
      </div>
      <div class="glass-panel" style="padding:10px 14px; font-size:0.82rem; border-left:4px solid var(--coral);">
        <strong>Jika refresh token dicuri:</strong> Penyerang bisa terus meminta access token baru. <strong>Mitigasi:</strong> Rotasi refresh token tiap dipakai, deteksi pemakaian ulang (reuse), dan cabut saat logout/perangkat hilang.
      </div>
    `
  },

  // SLIDE 19 — PENERAPAN PADA APLIKASI WEB DAN MOBILE
  {
    section: "BAGIAN 2 • OAUTH 2.0",
    theme: "oauth",
    title: "Penerapan pada Aplikasi Web dan Mobile",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Di mana token disimpan dan bagaimana login dijalankan</span>
        <h2 class="slide-title">Perbandingan Aplikasi Web vs Mobile</h2>
      </div>
      <div class="split-equal" style="flex:1; font-size:0.82rem;">
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--cyan); display:flex; flex-direction:column; gap:6px;">
          <strong class="text-cyan" style="font-size:0.95rem;">Aplikasi Web (SPA / server-side)</strong>
          <div>• <strong>Jenis client:</strong> Public (SPA) atau confidential (punya backend)</div>
          <div>• <strong>Grant:</strong> Authorization Code + PKCE (SPA); Code (backend)</div>
          <div>• <strong>Login UI:</strong> Redirect browser ke Authorization Server</div>
          <div>• <strong>Redirect URI:</strong> URL HTTPS terdaftar persis</div>
          <div>• <strong>Penyimpanan:</strong> Cookie HttpOnly + Secure + SameSite; hindari localStorage</div>
          <div>• <strong>Risiko khas:</strong> XSS mencuri token, CSRF</div>
          <div>• <strong>Praktik:</strong> Pola BFF (backend memegang token)</div>
        </div>
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--violet); display:flex; flex-direction:column; gap:6px;">
          <strong class="text-violet" style="font-size:0.95rem;">Aplikasi Mobile (Flutter / native)</strong>
          <div>• <strong>Jenis client:</strong> Public: tidak bisa menyimpan secret</div>
          <div>• <strong>Grant:</strong> Authorization Code + PKCE</div>
          <div>• <strong>Login UI:</strong> Browser sistem / in-app browser, bukan WebView buatan sendiri</div>
          <div>• <strong>Redirect URI:</strong> App Link / Universal Link atau custom scheme terdaftar</div>
          <div>• <strong>Penyimpanan:</strong> Keychain (iOS) / Keystore (Android), secure storage</div>
          <div>• <strong>Risiko khas:</strong> Redirect dicegat aplikasi lain, perangkat di-root</div>
          <div>• <strong>Praktik:</strong> Refresh token rotation, certificate pinning (opsional)</div>
        </div>
      </div>
      <div class="glass-panel" style="padding:10px 14px; font-size:0.84rem; border-left:4px solid var(--amber);">
        <strong>Aturan umum:</strong> validasi <code>redirect_uri</code> persis, selalu HTTPS, jangan tulis token ke log, dan token hanya dikirim ke API yang menjadi audience-nya.
      </div>
    `
  },

  // ========================================================================
  // BAGIAN 3 — JWT (SLIDE 20 - 25)
  // ========================================================================

  // SLIDE 20 — JWT: JSON WEB TOKEN & STRUKTUR (INTERAKTIF)
  {
    section: "BAGIAN 3 • JWT",
    theme: "jwt",
    title: "JWT: JSON Web Token (RFC 7519)",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Format token ringkas yang ditandatangani (RFC 7519)</span>
        <h2 class="slide-title">Struktur JWT: Header . Payload . Signature</h2>
      </div>
      <div class="glass-panel" style="padding:12px; font-family:var(--font-mono); font-size:0.86rem; word-break:break-all;">
        <span class="text-coral">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>.<span class="text-violet">eyJzdWIiOiIxMDEiLCJyb2xlIjoidXNlciIsImV4cCI6MTc5OTk5OTk5OX0</span>.<span class="text-cyan">SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c</span>
      </div>
      <div class="grid-3" style="flex:1; font-size:0.82rem;">
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--coral);"><strong class="text-coral">Header</strong><p class="text-soft" style="margin:6px 0;">Metadata: <code>alg</code> (mis. HS256/RS256) dan <code>typ</code>.</p><pre class="code-block">{"alg":"HS256","typ":"JWT"}</pre></div>
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--violet);"><strong class="text-violet">Payload (claims)</strong><p class="text-soft" style="margin:6px 0;">Data klaim: <code>sub</code>, <code>iss</code>, <code>aud</code>, <code>exp</code>, <code>iat</code>, <code>scope/role</code>.</p><pre class="code-block">{"sub":"101","role":"user","exp":1799999999}</pre></div>
        <div class="glass-panel" style="padding:14px; border-top:4px solid var(--cyan);"><strong class="text-cyan">Signature</strong><p class="text-soft" style="margin:6px 0;">Bukti isi tidak diubah (secret HS256 / private key RS256).</p><pre class="code-block">HMACSHA256(b64(h)+"."+b64(p), secret)</pre></div>
      </div>
      <div class="split-equal" style="font-size:0.84rem;">
        <div class="glass-panel" style="padding:12px;"><strong class="text-emerald">Mengapa banyak dipakai:</strong> Stateless—API cukup memverifikasi tanda tangan tanpa selalu menanyakan database/session store.</div>
        <div class="glass-panel" style="padding:12px;"><strong class="text-amber">Hubungan dengan OAuth 2.0:</strong> OAuth tidak mewajibkan format tertentu. JWT sering dipakai sebagai access token (dan ID Token pada OIDC).</div>
      </div>
    `
  },

  // SLIDE 21 — JWT BUKAN ENKRIPSI + DEMO DECODER
  {
    section: "BAGIAN 3 • JWT",
    theme: "jwt",
    title: "JWT Bukan Enkripsi (+ Demo Decoder)",
    onMount: () => {
      document.getElementById('h18-decode')?.addEventListener('click', () => {
        const out = document.getElementById('h18-out');
        if (out) out.textContent = atob("eyJzdWIiOiIxMDEiLCJuYW1lIjoiQnVkaSJ9");
      });
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-danger">Siapa pun yang memegang token dapat membaca isinya</span>
        <h2 class="slide-title">JWT Bukan Enkripsi (Base64URL ≠ Enkripsi)</h2>
      </div>
      <div class="split-equal" style="font-size:0.82rem;">
        <div class="demo-panel">
          <div class="demo-label">Demo Decoder Tanpa Kunci Rahasia: eyJzdWIiOiIxMDEiLCJuYW1lIjoiQnVkaSJ9</div>
          <button id="h18-decode" class="btn btn-primary">Decode Payload (atob)</button>
          <pre id="h18-out" class="code-block">Klik Decode untuk membaca payload...</pre>
        </div>
        <div class="glass-panel" style="padding:12px;">
          <strong class="text-violet">Dua hal yang berbeda:</strong><br>
          • <strong>Encoding (Base64URL):</strong> hanya mengubah format, bisa dibalik siapa saja.<br>
          • <strong>Enkripsi:</strong> butuh kunci untuk membaca (<strong>JWE</strong>).<br>
          • JWT umumnya hanya <strong>DITANDATANGANI (JWS)</strong>: isi terbaca, tak bisa diubah tanpa ketahuan.
        </div>
      </div>
      <div class="split-equal" style="font-size:0.8rem;">
        <div class="glass-panel" style="padding:12px; border-left:4px solid var(--emerald);"><strong class="text-emerald">Boleh di payload:</strong> <code>sub</code>, <code>role</code>, <code>scope</code>, <code>exp</code>, <code>iss</code>, <code>aud</code> (perlu dibaca API).</div>
        <div class="glass-panel" style="padding:12px; border-left:4px solid var(--coral);"><strong class="text-coral">Jangan di payload:</strong> Password, nomor KTP/kartu, PIN, secret/API key, data kesehatan.</div>
      </div>
      <div class="glass-panel" style="padding:10px 14px; font-size:0.82rem; border-left:4px solid var(--amber);">
        <strong>Kesalahan umum:</strong> "Token sudah ditandatangani jadi aman memuat data pribadi." → <strong>Salah:</strong> tanda tangan menjamin keutuhan, bukan kerahasiaan.
      </div>
    `
  },

  // SLIDE 22 — DEMO INTERAKTIF JWT PLAYGROUND & TAMPERING (HS256 WEB CRYPTO)
  {
    section: "BAGIAN 3 • DEMO JWT PLAYGROUND",
    theme: "jwt",
    title: "JWT Playground & Simulasi Tampering (HS256)",
    onMount: () => window.JwtPlayground && window.JwtPlayground.init(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Real Web Crypto API (HS256 Secret Simulasi Lokal)</span>
        <h2 class="slide-title">Generate, Decode, Tamper Payload &amp; Verify Signature</h2>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button id="jwt-gen" class="btn btn-primary">Generate Token</button>
        <button id="jwt-decode" class="btn">Decode</button>
        <button id="jwt-verify" class="btn btn-success">Verify Signature</button>
        <button id="jwt-tamper" class="btn btn-danger">Tamper Payload (role→admin)</button>
        <button id="jwt-copy" class="btn">Copy</button>
        <button id="jwt-reset" class="btn">Reset</button>
        <div id="jwt-verify-result" style="margin-left:auto; display:flex; align-items:center;"></div>
      </div>
      <div class="grid-3" style="flex:1; min-height:0;">
        <div class="demo-panel"><div class="demo-label">Header &amp; Payload Editor</div><textarea id="jwt-header-input" class="form-control mono" rows="3" style="font-size:0.78rem;"></textarea><textarea id="jwt-payload-input" class="form-control mono" rows="6" style="font-size:0.78rem; flex:1;"></textarea></div>
        <div class="demo-panel"><div class="demo-label">Token (Secret Lokal Demo, Bukan Produksi)</div><textarea id="jwt-token-output" class="form-control mono" style="flex:1; font-size:0.78rem; word-break:break-all;"></textarea></div>
        <div class="demo-panel"><div class="demo-label">Decoded Result</div><pre id="jwt-decoded-output" class="code-block" style="flex:1; font-size:0.78rem; overflow:auto;"></pre></div>
      </div>
    `
  },

  // SLIDE 23 — VALIDASI DAN PENYIMPANAN JWT (DEMO CHECKLIST)
  {
    section: "BAGIAN 3 • JWT",
    theme: "jwt",
    title: "Validasi dan Penyimpanan JWT",
    onMount: () => window.ExtraDemos && window.ExtraDemos.initJwtValDemo(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Token valid secara teknis belum tentu aman dipakai</span>
        <h2 class="slide-title">Checklist Validasi JWT &amp; Penyimpanan Aman</h2>
      </div>
      <div class="split-equal" style="flex:1;">
        <div class="demo-panel" style="font-size:0.84rem;">
          <div class="demo-label">Demo Validasi API (Matikan/Aktifkan Cek):</div>
          <label style="display:flex; gap:8px; align-items:center;"><input type="checkbox" id="val-sig" checked> 1. Signature &amp; Whitelist Alg (tolak <code>alg:none</code> → 401)</label>
          <label style="display:flex; gap:8px; align-items:center;"><input type="checkbox" id="val-exp" checked> 2. <code>exp / nbf / iat</code> (belum expired &amp; clock skew → 401)</label>
          <label style="display:flex; gap:8px; align-items:center;"><input type="checkbox" id="val-iss" checked> 3. <code>iss</code> (penerbit tepercaya → 401/403)</label>
          <label style="display:flex; gap:8px; align-items:center;"><input type="checkbox" id="val-aud" checked> 4. <code>aud</code> (ditujukan untuk API ini → 401/403)</label>
          <label style="display:flex; gap:8px; align-items:center;"><input type="checkbox" id="val-scope" checked> 5. Scope/role &amp; Kepemilikan objek <code>sub</code> (cegah BOLA → 403/404)</label>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div id="jwt-val-out" class="glass-panel" style="padding:14px; font-size:0.86rem;"></div>
          <div class="glass-panel" style="padding:12px; font-size:0.82rem;"><strong>Kunci:</strong> HS256 (secret manager); RS256/ES256 (private sign, JWKS public verify); rotasi kunci dengan <code>kid</code>.</div>
          <div class="glass-panel" style="padding:12px; font-size:0.82rem;"><strong>Penyimpanan:</strong> Mobile: Keychain/Keystore. Web: Cookie HttpOnly + Secure + SameSite; hindari localStorage. Jangan masukkan token ke URL/log.</div>
        </div>
      </div>
    `
  },

  // SLIDE 24 — FAILURE SCENARIO (DEMO 4 SKENARIO)
  {
    section: "BAGIAN 3 • JWT",
    theme: "jwt",
    title: "Failure Scenario (4 Skenario Kegagalan)",
    onMount: () => window.ExtraDemos && window.ExtraDemos.initFailureDemo(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-danger">Apa yang gagal, dampak, cara mendeteksi, dan cara menangani</span>
        <h2 class="slide-title">4 Failure Scenario Keamanan Token &amp; API (Klik Skenario)</h2>
      </div>
      <div class="grid-4">
        <button class="glass-panel fail-btn" data-f="bola" style="padding:12px; text-align:left; border-top:3px solid var(--coral);"><strong>1. BOLA</strong><br><span class="text-soft" style="font-size:0.78rem;">/orders/{id}</span></button>
        <button class="glass-panel fail-btn" data-f="xss" style="padding:12px; text-align:left; border-top:3px solid var(--amber);"><strong>2. Token Dicuri</strong><br><span class="text-soft" style="font-size:0.78rem;">XSS / Log</span></button>
        <button class="glass-panel fail-btn" data-f="refresh" style="padding:12px; text-align:left; border-top:3px solid var(--violet);"><strong>3. Refresh Bocor</strong><br><span class="text-soft" style="font-size:0.78rem;">Reuse</span></button>
        <button class="glass-panel fail-btn" data-f="alg" style="padding:12px; text-align:left; border-top:3px solid var(--cyan);"><strong>4. alg:none</strong><br><span class="text-soft" style="font-size:0.78rem;">Secret lemah</span></button>
      </div>
      <div id="fail-out" class="glass-panel" style="padding:18px; font-size:0.9rem; flex:1;">Klik salah satu dari 4 skenario di atas untuk melihat detail kegagalan, dampak, deteksi, dan penanganannya sesuai PDF.</div>
      <div class="glass-panel" style="padding:12px; font-size:0.84rem; border-left:4px solid var(--cyan);">
        <strong>Pola penanganan umum:</strong> fail closed (tolak bila ragu), catat log tanpa data sensitif, beri pesan error generik, dan beri tahu pengguna dengan jelas (UX).
      </div>
    `
  },

  // ========================================================================
  // BAGIAN 4 — SINTESIS, ANALISIS, HUBUNGAN MATERI 1 & 2, KUIS (SLIDE 25 - 32)
  // ========================================================================

  // SLIDE 25 — TRADE-OFF DAN ALTERNATIF
  {
    section: "BAGIAN 4 • SINTESIS & PENUTUP",
    theme: "api",
    title: "Trade-off dan Alternatif",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Tidak ada pilihan yang menang di semua sisi</span>
        <h2 class="slide-title">Trade-off dan Alternatif Arsitektur</h2>
      </div>
      <div style="display:grid; gap:8px; font-size:0.8rem; flex:1;">
        <div class="glass-panel" style="padding:10px 14px;"><strong>JWT (stateless):</strong> Mudah diskalakan, tanpa lookup tiap request | <em>Keterbatasan:</em> Sulit dicabut sebelum exp, token membesar, risiko isi terbaca | <em>Alternatif:</em> Opaque token + introspection / session server.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Access token pendek:</strong> Dampak pencurian kecil | <em>Keterbatasan:</em> Lebih sering refresh, kompleksitas client | <em>Alternatif:</em> Token lebih panjang + deteksi anomali.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Scope granular:</strong> Least privilege, audit jelas | <em>Keterbatasan:</em> Desain dan pemeliharaan rumit | <em>Alternatif:</em> Role kasar (lebih mudah, lebih longgar).</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Cek per objek di query:</strong> Menutup BOLA | <em>Keterbatasan:</em> Kode &amp; test lebih banyak, sedikit lebih lambat | <em>Alternatif:</em> Policy engine terpusat (OPA, ABAC).</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Gateway validasi token:</strong> Kebijakan terpusat, rate limit | <em>Keterbatasan:</em> Gateway jadi titik kritis | <em>Alternatif:</em> Validasi juga di tiap service (defense in depth).</div>
      </div>
      <div class="glass-panel" style="padding:12px 14px; font-size:0.84rem; border-left:4px solid var(--cyan);"><strong>Rekomendasi praktis:</strong> JWT pendek + refresh token yang bisa dicabut + validasi lengkap di gateway + cek kepemilikan objek di service.</div>
    `
  },

  // SLIDE 26 — DAFTAR KONTROL MITIGASI (PRODUK ANALISIS 3 — CHECKLIST INTERAKTIF)
  {
    section: "BAGIAN 4 • PRODUK ANALISIS 3",
    theme: "api",
    title: "Daftar Kontrol Mitigasi (Checklist Proyek)",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Checklist yang bisa langsung dipakai pada proyek (Produk Analisis 3)</span>
        <h2 class="slide-title">Daftar Kontrol Mitigasi (Klik untuk Centang)</h2>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.78rem; flex:1;">
        <div class="glass-panel" style="padding:12px; display:grid; gap:4px;">
          <strong class="text-cyan">API Security</strong>
          <label><input type="checkbox" checked> Otorisasi per objek di setiap endpoint ber-ID</label>
          <label><input type="checkbox" checked> Deny by default; cek role/scope per fungsi</label>
          <label><input type="checkbox" checked> Response DTO + allow-list properti (cegah API3)</label>
          <label><input type="checkbox" checked> Rate limiting &amp; kuota (API4, API6); Validasi input; HTTPS</label>
          <label><input type="checkbox" checked> Inventaris endpoint/versi; matikan debug (API9); Alert enumerasi</label>
        </div>
        <div class="glass-panel" style="padding:12px; display:grid; gap:4px;">
          <strong class="text-violet">OAuth 2.0</strong>
          <label><input type="checkbox" checked> Authorization Code + PKCE; tanpa Implicit/ROPC</label>
          <label><input type="checkbox" checked> Validasi redirect_uri persis dan parameter state</label>
          <label><input type="checkbox" checked> Scope minimum; consent jelas</label>
          <label><input type="checkbox" checked> Access token pendek; refresh token rotasi + revoke</label>
          <label><input type="checkbox" checked> Authorization server tepercaya; Client Credentials S2S</label>
        </div>
        <div class="glass-panel" style="padding:12px; display:grid; gap:4px;">
          <strong class="text-emerald">JWT</strong>
          <label><input type="checkbox" checked> Verifikasi signature dengan whitelist algoritma</label>
          <label><input type="checkbox" checked> Cek exp, iss, aud, scope</label>
          <label><input type="checkbox" checked> Tanpa data sensitif di payload</label>
          <label><input type="checkbox" checked> Secret/private key di secret manager; rotasi (kid)</label>
          <label><input type="checkbox" checked> Token tidak masuk URL/log; rencana pencabutan</label>
        </div>
        <div class="glass-panel" style="padding:12px; display:grid; gap:4px;">
          <strong class="text-amber">Web/Mobile</strong>
          <label><input type="checkbox" checked> Cookie HttpOnly + Secure + SameSite (web)</label>
          <label><input type="checkbox" checked> Keychain/Keystore (mobile)</label>
          <label><input type="checkbox" checked> Pesan error generik, UX untuk 401/403</label>
          <label><input type="checkbox" checked> Audit: correlation id + sub di log</label>
          <label><input type="checkbox" checked> Uji BOLA otomatis di CI/CD</label>
        </div>
      </div>
    `
  },

  // SLIDE 27 — SINTESIS DUA BACAAN
  {
    section: "BAGIAN 4 • SINTESIS & PENUTUP",
    theme: "jwt",
    title: "Sintesis Dua Bacaan",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">OWASP API Top 10 (utama) + Microsoft Entra OAuth 2.0 (pendamping)</span>
        <h2 class="slide-title">Sintesis Dua Bacaan</h2>
      </div>
      <div class="split-equal" style="flex:1; font-size:0.84rem;">
        <div class="glass-panel" style="padding:16px; border-top:4px solid var(--coral); display:grid; gap:6px;">
          <strong class="text-coral" style="font-size:0.95rem;">OWASP API Security Top 10 – 2023</strong>
          <div>• <strong>Fokus:</strong> Apa yang salah: daftar risiko, skenario serangan, pencegahan.</div>
          <div>• <strong>Inti pesan:</strong> Otorisasi harus diperiksa di level objek, properti, dan fungsi.</div>
          <div>• <strong>Peran token:</strong> Token dicuri / autentikasi lemah = API2.</div>
          <div>• <strong>Pemisahan peran:</strong> BOLA terjadi saat server lupa memeriksa pemilik.</div>
          <div>• <strong>Saling melengkapi:</strong> OAuth memberi izin yang benar, tetapi tidak menutup BOLA.</div>
        </div>
        <div class="glass-panel" style="padding:16px; border-top:4px solid var(--violet); display:grid; gap:6px;">
          <strong class="text-violet" style="font-size:0.95rem;">Microsoft Entra – OAuth 2.0</strong>
          <div>• <strong>Fokus:</strong> Bagaimana benar: komponen dan alur otorisasi.</div>
          <div>• <strong>Inti pesan:</strong> Akses terbatas lewat token dari authorization server atas persetujuan pemilik.</div>
          <div>• <strong>Peran token:</strong> Access token adalah bukti izin yang dipakai client ke resource server.</div>
          <div>• <strong>Pemisahan peran:</strong> Client terpisah dari resource owner; IdP terbitkan &amp; cabut token.</div>
          <div>• <strong>Saling melengkapi:</strong> Resource server tetap wajib menegakkan izin per objek.</div>
        </div>
      </div>
      <div class="glass-panel" style="padding:12px 16px; border-left:4px solid var(--emerald); font-size:0.88rem;">
        <strong>Sintesis dengan kata sendiri:</strong> OAuth 2.0 menjawab bagaimana izin diberikan dan dibawa; OWASP mengingatkan bahwa izin itu harus ditegakkan di setiap objek. Tanpa keduanya: token sempurna pun tetap bisa dipakai membaca data orang lain.
      </div>
    `
  },

  // SLIDE 28 — BENANG MERAH DENGAN MATERI 1: EVENT-DRIVEN (DEMO)
  {
    section: "BAGIAN 4 • SINTESIS & PENUTUP",
    theme: "oauth",
    title: "Benang Merah dengan Materi 1: Event-Driven",
    onMount: () => window.ExtraDemos && window.ExtraDemos.initEdaDemo(),
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Pertemuan 7 (Message Queue, Pub/Sub, EDA) → Pertemuan 14</span>
        <h2 class="slide-title">Aliran Event Juga Harus Aman (Klik Komponen)</h2>
      </div>
      <div class="grid-4">
        <button class="glass-panel eda-btn" data-e="gateway" style="padding:12px;"><strong class="text-cyan">API Gateway</strong><br><span class="text-soft" style="font-size:0.78rem;">Validasi JWT</span></button>
        <button class="glass-panel eda-btn" data-e="broker" style="padding:12px;"><strong class="text-violet">Broker &amp; Topic</strong><br><span class="text-soft" style="font-size:0.78rem;">OrderCreated + ACL</span></button>
        <button class="glass-panel eda-btn" data-e="consumer" style="padding:12px;"><strong class="text-coral">Consumer</strong><br><span class="text-soft" style="font-size:0.78rem;">Cek orderId (Async BOLA)</span></button>
        <button class="glass-panel eda-btn" data-e="dlq" style="padding:12px;"><strong class="text-amber">DLQ</strong><br><span class="text-soft" style="font-size:0.78rem;">Data Sensitif</span></button>
      </div>
      <div id="eda-out" class="glass-panel" style="padding:14px; font-size:0.88rem;">Klik komponen di atas untuk melihat fungsi keamanan tiap komponen Event-Driven Architecture.</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:0.8rem; flex:1;">
        <div class="glass-panel" style="padding:10px;"><strong>Konteks identitas di event:</strong> Bawa <code>sub/tenant/correlation id</code>, bukan access token mentah (bisa kedaluwarsa/bocor di log broker).</div>
        <div class="glass-panel" style="padding:10px;"><strong>Consumer ≠ pengguna:</strong> Pakai Client Credentials/mTLS &amp; cek kepemilikan <code>orderId</code> (cegah BOLA di jalur async).</div>
        <div class="glass-panel" style="padding:10px;"><strong>Broker &amp; topic:</strong> Autentikasi producer/consumer, ACL per topic (least privilege), idempotent consumer.</div>
        <div class="glass-panel" style="padding:10px;"><strong>DLQ &amp; data sensitif:</strong> Poison message di dead-letter queue sering berisi data pribadi: mask, batasi akses, tetapkan retensi.</div>
      </div>
    `
  },

  // SLIDE 29 — DAMPAK TERHADAP ARSITEKTUR WEB/MOBILE KELOMPOK
  {
    section: "BAGIAN 4 • SINTESIS & PENUTUP",
    theme: "api",
    title: "Dampak terhadap Arsitektur Web/Mobile Kelompok",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Sebelum dan sesudah menerapkan keamanan token dan otorisasi</span>
        <h2 class="slide-title">Dampak terhadap Arsitektur Web/Mobile</h2>
      </div>
      <div style="display:grid; gap:8px; font-size:0.8rem; flex:1;">
        <div class="glass-panel" style="padding:10px 14px;"><strong>Aplikasi mobile/web:</strong> <em>Sebelum:</em> Token di localStorage/SharedPreferences; login form sendiri → <em>Sesudah:</em> OAuth 2.0 Auth Code + PKCE; Keychain/Keystore atau cookie HttpOnly.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>API Gateway:</strong> <em>Sebelum:</em> Hanya routing → <em>Sesudah:</em> Validasi JWT, rate limiting, throttling, log akses.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Service:</strong> <em>Sebelum:</em> Percaya ID dari request; role dicek di UI → <em>Sesudah:</em> Cek scope/role per endpoint + kepemilikan objek di query.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Event / broker &amp; Observability:</strong> <em>Sebelum:</em> Event/log berisi token &amp; data sensitif; tanpa ACL/alert → <em>Sesudah:</em> sub + correlation id, ACL topic, idempotent consumer, log aman + alert enumerasi 401/403.</div>
      </div>
      <div class="glass-panel" style="padding:12px 14px; font-size:0.82rem; border-left:4px solid var(--amber);">
        <strong>Pertanyaan refleksi untuk proyek kelompok:</strong> 1) Endpoint mana yang menerima ID objek? Sudah dicek pemiliknya? 2) Di mana token disimpan? 3) Apa yang terjadi bila consumer event menerima orderId milik pengguna lain? 4) Siapa yang boleh mencabut token?
      </div>
    `
  },

  // SLIDE 30 — SIMPULAN: TIGA HAL YANG PERLU DIINGAT
  {
    section: "BAGIAN 4 • SINTESIS & PENUTUP",
    theme: "api",
    title: "Simpulan: Tiga Hal yang Perlu Diingat",
    html: `
      <div class="slide-header">
        <span class="badge">Untuk teman sekelas</span>
        <h2 class="slide-title">Simpulan: Tiga Hal yang Perlu Diingat</h2>
      </div>
      <div class="grid-3 stagger" style="flex:1; align-items:stretch;">
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--cyan); display:flex; flex-direction:column; justify-content:space-between;">
          <div><strong class="text-cyan" style="font-size:1.1rem;">1. Login saja tidak cukup</strong><p class="text-soft" style="font-size:0.9rem; margin-top:10px;">Cek kepemilikan objek di setiap request ber-ID. BOLA adalah risiko nomor 1 API Top 10 2023.</p></div>
          <div class="mono text-cyan" style="font-size:2rem; font-weight:900; opacity:0.35; text-align:right;">01</div>
        </div>
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--violet); display:flex; flex-direction:column; justify-content:space-between;">
          <div><strong class="text-violet" style="font-size:1.1rem;">2. OAuth 2.0 = akses terbatas lewat token</strong><p class="text-soft" style="font-size:0.9rem; margin-top:10px;">Pakai Authorization Code + PKCE; access token pendek, refresh token dikelola, scope minimum.</p></div>
          <div class="mono text-violet" style="font-size:2rem; font-weight:900; opacity:0.35; text-align:right;">02</div>
        </div>
        <div class="glass-panel" style="padding:20px; border-top:4px solid var(--emerald); display:flex; flex-direction:column; justify-content:space-between;">
          <div><strong class="text-emerald" style="font-size:1.1rem;">3. JWT ditandatangani, bukan dienkripsi</strong><p class="text-soft" style="font-size:0.9rem; margin-top:10px;">Isi bisa dibaca siapa saja: jangan taruh data sensitif. Validasi signature, exp, iss, aud.</p></div>
          <div class="mono text-emerald" style="font-size:2rem; font-weight:900; opacity:0.35; text-align:right;">03</div>
        </div>
      </div>
      <div class="glass-panel" style="padding:16px; text-align:center; font-size:1.05rem; font-weight:700; color:var(--cyan);">
        "Aplikasi yang aman bukan yang tanpa pintu, tetapi yang tahu siapa boleh masuk, dan ke mana."
      </div>
    `
  },

  // SLIDE 31 — KUIS INTERAKTIF (5 SOAL ASLI PDF)
  {
    section: "BAGIAN 4 • KUIS INTERAKTIF",
    theme: "api",
    title: "Kuis: Cek Pemahaman (5 Soal PDF)",
    onMount: () => window.QuizSystem && window.QuizSystem.renderQuizSlide(0),
    html: `<div id="quiz-main-container" style="display:flex; flex-direction:column; height:100%; justify-content:center;"></div>`
  },

  // SLIDE 32 — KUNCI JAWABAN KUIS
  {
    section: "BAGIAN 4 • KUNCI JAWABAN",
    theme: "jwt",
    title: "Kunci Jawaban Kuis",
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge badge-success">Kunci Jawaban Resmi PDF</span>
        <h2 class="slide-title">Kunci Jawaban Kuis</h2>
      </div>
      <div style="display:grid; gap:8px; font-size:0.8rem; flex:1;">
        <div class="glass-panel" style="padding:10px 14px;"><strong>Jawaban 1:</strong> AuthN membuktikan identitas (login/token valid); AuthZ menentukan hak (boleh melihat pesanan itu?). Contoh: Khatarina login (AuthN) tetapi hanya boleh membuka pesanannya sendiri (AuthZ).</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Jawaban 2:</strong> BOLA (Broken Object Level Authorization). Penyebab: API hanya memeriksa token, tidak memeriksa pemilik objek. Perbaikan: query dengan id DAN user_id dari token (sub), balas 404/403, tambah test dan alert.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Jawaban 3:</strong> PKCE mengikat authorization code ke client yang memulai alur lewat code_challenge/code_verifier. Jika code dicegat, penyerang tidak bisa menukarnya. Penting karena aplikasi mobile tidak bisa menyimpan client secret.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Jawaban 4:</strong> JWT hanya di-encode/ditandatangani, isinya terbaca siapa saja; menjamin keutuhan, bukan kerahasiaan. Simpan hanya sub/role/scope di token, data sensitif di server, atau gunakan JWE bila terpaksa.</div>
        <div class="glass-panel" style="padding:10px 14px;"><strong>Jawaban 5:</strong> Access token pendek membatasi dampak jika dicuri; refresh token memperbarui tanpa login ulang. Bila refresh token bocor, penyerang bisa terus meminta token baru: gunakan rotasi, deteksi reuse, dan cabut saat logout/perangkat hilang.</div>
      </div>
    `
  },

  // SLIDE 33 — REFERENSI DAN CATATAN PENGGUNAAN AI
  {
    section: "BAGIAN 4 • REFERENSI",
    theme: "api",
    title: "Referensi dan Catatan Penggunaan AI",
    html: `
      <div class="slide-header">
        <span class="badge">Sumber Resmi &amp; Transparansi</span>
        <h2 class="slide-title">15 Referensi API Security, OAuth 2.0, dan JWT</h2>
      </div>
      <div class="reference-list" aria-label="Daftar 15 referensi">
        <div class="reference-item">1. OWASP Foundation. (2023). <em>OWASP API Security Top 10.</em> <a href="https://owasp.org/API-Security/editions/2023/en/0x00-header/" target="_blank" rel="noopener noreferrer">Buka sumber</a></div>
        <div class="reference-item">2. OWASP Foundation. <em>REST Security Cheat Sheet.</em> <a href="https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Buka sumber</a></div>
        <div class="reference-item">3. Hardt, D. (2012). <em>The OAuth 2.0 Authorization Framework.</em> RFC 6749. <a href="https://www.rfc-editor.org/rfc/rfc6749" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">4. Lodderstedt, T., et al. (2025). <em>Best Current Practice for OAuth 2.0 Security.</em> RFC 9700. <a href="https://www.rfc-editor.org/rfc/rfc9700" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">5. Sakimura, N., et al. (2015). <em>Proof Key for Code Exchange by OAuth Public Clients.</em> RFC 7636. <a href="https://www.rfc-editor.org/rfc/rfc7636" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">6. Denniss, W. &amp; Bradley, J. (2017). <em>OAuth 2.0 for Native Apps.</em> RFC 8252. <a href="https://www.rfc-editor.org/rfc/rfc8252" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">7. Jones, M., Bradley, J. &amp; Sakimura, N. (2015). <em>JSON Web Token (JWT).</em> RFC 7519. <a href="https://www.rfc-editor.org/rfc/rfc7519" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">8. Jones, M., Bradley, J. &amp; Sakimura, N. (2015). <em>JSON Web Signature (JWS).</em> RFC 7515. <a href="https://www.rfc-editor.org/rfc/rfc7515" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">9. Bertocci, V. (2021). <em>JSON Web Token (JWT) Profile for OAuth 2.0 Access Tokens.</em> RFC 9068. <a href="https://www.rfc-editor.org/rfc/rfc9068" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">10. Lodderstedt, T., Dronia, S. &amp; Snyder, M. (2013). <em>OAuth 2.0 Token Revocation.</em> RFC 7009. <a href="https://www.rfc-editor.org/rfc/rfc7009" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">11. Microsoft. <em>OAuth 2.0 authorization with Microsoft Entra ID.</em> Microsoft Learn. <a href="https://learn.microsoft.com/en-us/entra/architecture/auth-oauth2" target="_blank" rel="noopener noreferrer">Buka panduan</a></div>
        <div class="reference-item">12. Jones, M. &amp; Hardt, D. (2012). <em>The OAuth 2.0 Authorization Framework: Bearer Token Usage.</em> RFC 6750. <a href="https://www.rfc-editor.org/rfc/rfc6750" target="_blank" rel="noopener noreferrer">Buka RFC</a></div>
        <div class="reference-item">13. Temoshok, D., et al. (2025). <em>Digital Identity Guidelines: Authentication and Authenticator Management.</em> NIST SP 800-63B-4. <a href="https://csrc.nist.gov/pubs/sp/800/63/b/4/final" target="_blank" rel="noopener noreferrer">Buka publikasi</a></div>
        <div class="reference-item">14. Fett, D., Küsters, R. &amp; Schmitz, G. (2016). <em>A Comprehensive Formal Security Analysis of OAuth 2.0.</em> ACM CCS. <a href="https://doi.org/10.1145/2976749.2978385" target="_blank" rel="noopener noreferrer">Buka DOI</a></div>
        <div class="reference-item">15. Madden, N. (2020). <em>API Security in Action.</em> Manning Publications. <a href="https://www.manning.com/books/api-security-in-action" target="_blank" rel="noopener noreferrer">Info buku</a></div>
      </div>
      <div class="reference-ai-note">
        <strong>Catatan penggunaan AI:</strong> Claude (Anthropic) digunakan untuk membantu menyusun outline, rancangan diagram, contoh kode, dan desain visual. Isi materi dan referensi perlu ditinjau serta diverifikasi oleh kelompok sebelum presentasi.
      </div>
    `
  },

  // SLIDE 34 — SIMULASI TERPADU OAUTH, TOKEN, SCOPE, DAN BOLA
  {
    section: "BAGIAN 5 • SIMULASI TERPADU",
    theme: "oauth",
    title: "Simulasi Terpadu: Login hingga Otorisasi Objek",
    onMount: () => {
      document.querySelector('.slide-content')?.classList.add('slide-compact');
      const steps = [
        {
          title: "1. Memulai login",
          detail: "Aplikasi mengarahkan pengguna ke /authorize dengan scope orders:read, state, dan code_challenge PKCE. Untuk uji BOLA, gunakan Khatarina (sub 101) dan Order 102 milik Arya."
        },
        {
          title: "2. Persetujuan dan pertukaran code",
          detail: "Pengguna menyetujui izin. Client menukar authorization code satu kali dengan code_verifier; Authorization Server menerbitkan access token berumur pendek."
        },
        {
          title: "3. Mengirim request ke API",
          detail: "Client mengirim GET /orders/{id} dengan access token melalui HTTPS. API memvalidasi signature, exp, iss, aud, dan scope sebelum memproses request."
        },
        {
          title: "4. Memeriksa kepemilikan objek",
          detail: ""
        }
      ];
      let step = 0;
      const output = document.getElementById('e2e-output');
      const userSelect = document.getElementById('e2e-user');
      const orderSelect = document.getElementById('e2e-order');
      const ownerCheck = document.getElementById('e2e-owner-check');

      const render = () => {
        if (!output) return;
        const current = steps[step];
        let detail = current.detail;

        if (step === 3 && userSelect && orderSelect && ownerCheck) {
          const user = userSelect.value;
          const order = orderSelect.value;
          const owner = order;
          const matchesOwner = user === owner;
          const orderNames = { "101": "Khatarina", "102": "Arya" };
          const status = matchesOwner
            ? "200 OK"
            : ownerCheck.checked
              ? "404 Not Found"
              : "200 OK — BOLA";
          const explanation = matchesOwner
            ? `Order ${order} memang milik ${orderNames[order]}; API dapat mengembalikan data.`
            : ownerCheck.checked
              ? `Order ${order} bukan milik ${orderNames[user]}; query dengan sub dari token tidak menemukan objek, sehingga akses ditolak.`
              : `Pemeriksaan pemilik dilewati; API mengembalikan order milik ${orderNames[order]} kepada ${orderNames[user]}.`;
          detail = `Token Khatarina/Arya valid • scope: orders:read\nGET /orders/${order} • sub=${user}\n${explanation}\nHasil simulasi: ${status}`;
        }

        output.innerHTML = `<span class="badge ${step === 3 && !ownerCheck?.checked && userSelect?.value !== orderSelect?.value ? 'badge-danger' : 'badge-success'}">Langkah ${step + 1} / ${steps.length}</span><h3 style="margin:10px 0 6px;">${current.title}</h3><pre class="code-block" style="white-space:pre-wrap; font-size:0.82rem;">${detail}</pre>`;
      };

      document.getElementById('e2e-next')?.addEventListener('click', () => {
        if (step < steps.length - 1) step++;
        render();
      });
      document.getElementById('e2e-reset')?.addEventListener('click', () => {
        step = 0;
        if (userSelect) userSelect.value = "101";
        if (orderSelect) orderSelect.value = "102";
        if (ownerCheck) ownerCheck.checked = true;
        render();
      });
      [userSelect, orderSelect, ownerCheck].forEach((control) => {
        control?.addEventListener('change', render);
      });
      render();
    },
    html: `
      <div class="slide-header" style="margin-bottom:8px;">
        <span class="badge">Latihan akhir: gabungkan OAuth 2.0, PKCE, scope, JWT, dan BOLA</span>
        <h2 class="slide-title">Simulasi Terpadu: Login hingga Otorisasi Objek</h2>
      </div>
      <div class="split-equal e2e-layout" style="flex:1; min-height:0;">
        <div class="demo-panel" style="gap:8px; padding:12px;">
          <div class="demo-label">Skenario Request</div>
          <select id="e2e-user" class="form-control" aria-label="Pengguna dalam token (sub)">
            <option value="101">Khatarina (sub: 101)</option>
            <option value="102">Arya (sub: 102)</option>
          </select>
          <select id="e2e-order" class="form-control" aria-label="Order yang diminta">
            <option value="101">Order 101 (milik Khatarina)</option>
            <option value="102" selected>Order 102 (milik Arya)</option>
          </select>
          <label style="display:flex; gap:8px; align-items:center;"><input id="e2e-owner-check" type="checkbox" checked> API memeriksa kepemilikan objek</label>
          <p class="text-soft" style="font-size:0.76rem; margin:0;">Khatarina + Order 102 milik Arya menguji BOLA.</p>
          <div style="display:flex; gap:8px; margin-top:auto;">
            <button id="e2e-next" class="btn btn-primary" style="flex:1;">Langkah Berikutnya →</button>
            <button id="e2e-reset" class="btn">Reset</button>
          </div>
        </div>
        <div id="e2e-output" class="glass-panel" style="padding:16px; font-size:0.88rem; flex:1;"></div>
      </div>
    `
  },
  // SLIDE 35 — PANTUN PENUTUP
  {
    section: "PENUTUP",
    theme: "api",
    title: "TERIMA KASIH",
    html: `
      <div class="closing-screen">
        <h2 class="closing-message">
          <span>TERIMA KASIH</span>
          <span class="closing-recipient">Bpk Ahsanun Naseh Khudori S.Kom., M.Kom.</span>
          <span>&amp;</span>
          <span>GEN 5 INFORMATIKA</span>
        </h2>
      </div>
    `
  }
];
