// ==========================================================================
// SOURCE SLIDE DATA — API SECURITY, OAUTH 2.0, AND JWT
// ==========================================================================

(function () {
  const SVG = {
    lock: (color = '#fff', size = 28) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="11" rx="2.5" fill="${color}"/><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    key: (color = '#fff', size = 28) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><circle cx="8.5" cy="8.5" r="4.5" stroke="${color}" stroke-width="2.4"/><path d="M12 12l8 8M17 17l2.5-2.5M14.5 14.5l2-2" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    shield: (color = '#fff', size = 28) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><path d="M12 2.5L4.5 5.8v5.7c0 5 3.2 9.4 7.5 10.5 4.3-1.1 7.5-5.5 7.5-10.5V5.8L12 2.5z" fill="${color}"/></svg>`,
    user: (color = '#fff', size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5v1H4v-1z"/></svg>`,
    phone: (color = '#fff', size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="${color}"/><circle cx="12" cy="18.5" r="1" fill="#7c3aed"/></svg>`,
    server: (color = '#fff', size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="4.5" rx="1.2" fill="${color}"/><rect x="3" y="10" width="18" height="4.5" rx="1.2" fill="${color}"/><rect x="3" y="16" width="18" height="4.5" rx="1.2" fill="${color}"/></svg>`,
    db: (color = '#111111', size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 7.5v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4c-1.8 1.3-4.8 2-8 2s-6.2-.7-8-2z"/><path d="M4 13.5v4c0 1.7 3.6 3 8 3s8-1.3 8-3v-4c-1.8 1.3-4.8 2-8 2s-6.2-.7-8-2z"/></svg>`,
    gateway: (color = '#ea580c', size = 22) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="4.5" rx="1" fill="${color}"/><rect x="4" y="10" width="16" height="4.5" rx="1" fill="${color}"/><rect x="4" y="16" width="16" height="4.5" rx="1" fill="${color}"/><circle cx="7" cy="6.2" r="1" fill="#fff"/><circle cx="7" cy="12.2" r="1" fill="#fff"/><circle cx="7" cy="18.2" r="1" fill="#fff"/></svg>`
  };

  function footerHtml(pageNum, accent, activeDotIdx, sourceText = '') {
    const colorMap = { teal: '#c8102e', orange: '#c8102e', blue: '#7a0c1e', purple: '#fca5a5' };
    const numTextColor = accent === 'purple' ? '#111111' : '#ffffff';
    const dotCls = `active-${accent}`;
    const dots = [0, 1, 2].map(i => `<span class="pdf-sdot ${i === activeDotIdx ? dotCls : ''}"></span>`).join('');
    return `
      <footer class="pdf-footer">
        <span>Sistem Terdistribusi &nbsp;|&nbsp; ITSK RS dr. Soepraoen Malang &nbsp;|&nbsp; Kelompok 6</span>
        <span class="pdf-footer-source">${sourceText}</span>
        <div class="pdf-footer-right">
          <div class="pdf-section-dots">${dots}</div>
          <span class="pdf-page-num" style="background:${colorMap[accent]};color:${numTextColor};">${pageNum}</span>
        </div>
      </footer>
    `;
  }

  function contentShell({ accent, pill, title, subtitle, pageNum, dotIdx = 0, source = '', demoBtn = '', body }) {
    return `
      <div class="pdf-slide">
        <div class="pdf-left-bar bar-${accent}"></div>
        <div class="pdf-decor-circle-1 decor-${accent}"></div>
        <div class="pdf-decor-circle-2 decor-${accent}"></div>
        <div class="pdf-dots"></div>
        <div class="pdf-inner">
          <div class="pdf-header-row">
            <div>
              <span class="pdf-pill pill-${accent}">${pill}</span>
              <h1 class="pdf-title">${title}</h1>
              ${subtitle ? `<p class="pdf-subtitle">${subtitle}</p>` : ''}
            </div>
            ${demoBtn}
          </div>
          ${body}
        </div>
        ${footerHtml(pageNum, accent, dotIdx, source)}
      </div>
    `;
  }

  function demoTrigger(demoKey, label, colorClass = 'trigger-teal') {
    return `<button type="button" class="slide-demo-trigger ${colorClass}" data-open-demo="${demoKey}">▶ ${label}</button>`;
  }

  function practiceTrigger(practiceKey) {
    return `<button type="button" class="slide-demo-trigger trigger-teal" data-open-demo="practice" data-practice="${practiceKey}">▶ Coba Simulasi</button>`;
  }

  function expandedSlide({ pageNum, section, title, subtitle, cards, callout, demoBtn = '' }) {
    const body = `
      <div class="expanded-grid">
        ${cards.map(([heading, text], index) => `
          <article class="expanded-card">
            <span class="expanded-card-number">${String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2>${heading}</h2>
              <p>${text}</p>
            </div>
          </article>
        `).join('')}
      </div>
    `;
    return {
      section,
      theme: 'intro',
      title,
      html: contentShell({
        accent: 'teal',
        pill: section,
        title,
        subtitle,
        pageNum,
        demoBtn,
        body: callout
          ? `${body}<div class="expanded-callout">${callout}</div>`
          : body
      })
    };
  }

  function sectionDividerSlide({
    section,
    theme,
    title,
    partLabel,
    subtitle,
    question,
    points,
    accent,
    icon
  }) {
    return {
      section,
      theme,
      title,
      html: `
        <div class="pdf-slide slide-divider divider-${accent}">
          <div class="divider-circle-big"></div>
          <div class="divider-circle-top"></div>
          <div class="divider-circle-br"></div>
          <div class="divider-dots"></div>
          <div class="divider-inner">
            <div><span class="divider-pill">${partLabel}</span></div>
            <div class="divider-main-grid">
              <div>
                <h1 class="divider-h1">${title}</h1>
                <p class="divider-lead">${subtitle}</p>
                <div style="background:#ffffff;color:#111111;border-radius:16px;padding:18px 22px;">
                  <div style="font-size:11px;font-weight:800;color:#c8102e;letter-spacing:0.04em;margin-bottom:6px;">PERTANYAAN KUNCI</div>
                  <div style="font-size:17px;font-weight:700;color:#111111;">${question}</div>
                </div>
              </div>
              <div class="divider-right-card">
                <div class="divider-icon-circle" style="background:#fae8ea;">${icon}</div>
                <div style="text-align:center;font-size:16.5px;font-weight:800;color:#ffe34d;margin-bottom:16px;">Fokus Bagian Ini</div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:15px;color:#fff3c7;">
                  ${points.map((point) => `<li><span style="color:#ffe34d;font-weight:800;">●</span> &nbsp;${point}</li>`).join('')}
                </ul>
              </div>
            </div>
            <div class="divider-footer">
              <span>Sistem Terdistribusi &nbsp;|&nbsp; ITSK RS dr. Soepraoen Malang &nbsp;|&nbsp; Kelompok 6</span>
              <span style="font-weight:700;">1</span>
            </div>
          </div>
        </div>
      `
    };
  }

  // Definitions retain their original source order; the final presentation order is assembled below.
  window.SLIDES_DATA = [
    // ========================================================================
    // SLIDE 1 — COVER
    // ========================================================================
    {
      section: 'COVER',
      theme: 'cover',
      title: 'API Security, OAuth 2.0, dan JWT',
      html: `
        <div class="pdf-slide slide-cover">
          <div class="cover-circle-tl"></div>
          <div class="cover-circle-r1"></div>
          <div class="cover-circle-r2"></div>
          <div class="cover-circle-r3"></div>
          <div class="cover-icons-cluster">
            <div class="cover-icon-bubble" style="width:128px;height:128px;background:linear-gradient(135deg,#1e40af,#c8102e);left:36px;top:0;border:2px solid rgba(255,255,255,0.28);">
              ${SVG.lock('#ffffff', 62)}
            </div>
            <div class="cover-icon-bubble" style="width:106px;height:106px;background:linear-gradient(135deg,#7a0c1e,#7a0c1e);left:156px;top:108px;border:2px solid rgba(255,255,255,0.28);">
              ${SVG.key('#ffffff', 54)}
            </div>
            <div class="cover-icon-bubble" style="width:94px;height:94px;background:linear-gradient(135deg,#fca5a5,#f3d1d6);left:0;top:174px;border:2px solid #ffffff;">
              ${SVG.shield('#7a0c1e', 46)}
            </div>
          </div>
          <div class="cover-content">
            <div>
              <h1 class="cover-title">API Security,<br><span class="mint">OAuth 2.0, dan JWT</span></h1>
              <p class="cover-sub">Mengamankan API untuk aplikasi <strong>web &amp; mobile</strong> : siapa kamu, boleh akses apa, dan bagaimana buktinya dibawa.</p>
            </div>
            <div>
              <div class="cover-team-label">KELOMPOK 6 &nbsp;|&nbsp; ANGGOTA KELOMPOK:</div>
              <div class="cover-members-grid">
                <div>1. Khatarina Lusia Ose (24102033)</div>
                <div>5. Dewi Nafiatul Khusnaini (24102031)</div>
                <div>2. Arya Anugrah Saputra (24102027)</div>
                <div>6. Veronica Ananda (24102021)</div>
                <div>3. Anggun Tri Pratiwi (24102026)</div>
                <div>7. Devita Dwi Putri (24102024)</div>
                <div>4. Salma Nurul Aliyah (24102036)</div>
              </div>
              <div class="cover-lecturer">
                <div class="cover-lecturer-label">DOSEN PENGAMPU:</div>
                <div class="cover-lecturer-name">Ahsanun Naseh Khudori, S.Kom., M.Kom.</div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // SLIDE 2 — PEMBUKAAN
    // ========================================================================
    {
      section: 'PEMBUKAAN',
      theme: 'intro',
      title: 'Masalah Nyata: Ganti Satu Angka, Data Orang Lain Terbuka',
      html: contentShell({
        accent: 'teal',
        pill: 'PEMBUKAAN',
        title: 'Masalah Nyata: Ganti Satu Angka, Data Orang Lain Terbuka',
        subtitle: 'Gejala yang bisa diamati pengguna di aplikasi kampus',
        pageNum: 2,
        dotIdx: 0,
        body: `
          <div class="s2-grid">
            <div class="s2-phone">
              <div class="s2-phone-screen">
                <div style="text-align:center;font-weight:800;font-size:15px;color:#111111;">Aplikasi Kampus</div>
                <div class="s2-url-bar">/api/invoices/101</div>
                <div class="s2-invoice-ok">
                  <div style="font-size:13px;font-weight:700;color:#c8102e;">Tagihan UKT – Andi</div>
                  <div style="font-size:12px;color:#5c5650;margin:3px 0 6px;">Semester 5</div>
                  <div style="font-size:21px;font-weight:800;color:#111111;">Rp 3.500.000</div>
                </div>
                <div class="s2-invoice-leak" style="margin-top:auto;">
                  <div style="text-align:center;font-size:12px;font-weight:600;color:#dc2626;">Andi ubah URL jadi</div>
                  <div style="text-align:center;font-size:12px;font-weight:800;color:#dc2626;margin-bottom:8px;">/api/invoices/102</div>
                  <div style="font-size:13px;font-weight:700;color:#dc2626;">Tagihan UKT – Sari</div>
                  <div style="font-size:21px;font-weight:800;color:#dc2626;margin:2px 0 6px;">Rp 3.500.000</div>
                  <div style="font-size:11.5px;color:#dc2626;">Seharusnya tidak terlihat!</div>
                </div>
              </div>
            </div>
            <div class="s2-right-col">
              <div class="s2-what-box">
                <div style="font-size:16.5px;font-weight:800;color:#ea580c;margin-bottom:8px;">Apa yang terjadi?</div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#1c1917;">
                  <li><span style="color:#f97316;font-weight:800;">●</span> &nbsp;Andi <strong>sudah login</strong> dan tokennya sah, tetapi server tidak mengecek <strong>siapa pemilik</strong> data nomor 102.</li>
                  <li><span style="color:#f97316;font-weight:800;">●</span> &nbsp;Penyerang tinggal mengulang 1, 2, 3, ... ribuan kali: kebocoran data <strong>massal</strong> .</li>
                  <li><span style="color:#f97316;font-weight:800;">●</span> &nbsp;Inilah <strong style="color:#dc2626;">BOLA</strong> , risiko <strong>nomor 1</strong> di OWASP API Security Top 10 (2023).</li>
                </ul>
              </div>
              <div>
                <div style="font-size:16.5px;font-weight:800;color:#111111;margin-bottom:10px;">Tiga pertanyaan yang akan kita jawab hari ini</div>
                <div class="s2-q-grid">
                  <div class="s2-q-card">
                    <div class="s2-q-top" style="background:#c8102e;"></div>
                    <div class="s2-q-body">
                      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                        <span style="width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#1e40af,#c8102e);display:flex;align-items:center;justify-content:center;">${SVG.lock('#fff', 22)}</span>
                        <span style="font-size:13px;font-weight:700;color:#c8102e;">Bagian 1</span>
                      </div>
                      <div style="font-size:17px;font-weight:800;color:#111111;margin-bottom:8px;">Boleh akses apa?</div>
                      <div style="font-size:12.5px;color:#5c5650;">Otorisasi per objek (API Security)</div>
                    </div>
                  </div>
                  <div class="s2-q-card">
                    <div class="s2-q-top" style="background:#7a0c1e;"></div>
                    <div class="s2-q-body">
                      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                        <span style="width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#7a0c1e,#7a0c1e);display:flex;align-items:center;justify-content:center;">${SVG.key('#fff', 22)}</span>
                        <span style="font-size:13px;font-weight:700;color:#7a0c1e;">Bagian 2</span>
                      </div>
                      <div style="font-size:17px;font-weight:800;color:#111111;margin-bottom:8px;">Bagaimana dapat izin?</div>
                      <div style="font-size:12.5px;color:#5c5650;">Delegasi izin lewat token (OAuth 2.0)</div>
                    </div>
                  </div>
                  <div class="s2-q-card">
                    <div class="s2-q-top" style="background:#e63950;"></div>
                    <div class="s2-q-body">
                      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                        <span style="width:46px;height:46px;border-radius:50%;background:#fae8ea;border:1.5px solid #e63950;display:flex;align-items:center;justify-content:center;">${SVG.shield('#7a0c1e', 22)}</span>
                        <span style="font-size:13px;font-weight:700;color:#7a0c1e;">Bagian 3</span>
                      </div>
                      <div style="font-size:17px;font-weight:800;color:#111111;margin-bottom:8px;">Apa bukti yang dibawa?</div>
                      <div style="font-size:12.5px;color:#5c5650;">Format token bertanda tangan (JWT)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 3 — PEMBATAS BAGIAN 1: API SECURITY
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'Bagian 1: API Security',
      html: `
        <div class="pdf-slide slide-divider divider-orange">
          <div class="divider-circle-big"></div>
          <div class="divider-circle-top"></div>
          <div class="divider-circle-br"></div>
          <div class="divider-dots"></div>
          <div class="divider-inner">
            <div><span class="divider-pill" style="color:#17243b;">BAGIAN 1 DARI 3</span></div>
            <div class="divider-main-grid">
              <div>
                <h1 class="divider-h1">API Security</h1>
                <div style="font-size:19px;font-weight:700;margin-bottom:8px;">Apa Itu API Security?</div>
                <p class="divider-lead" style="font-size:17.5px;margin-bottom:20px;">API Security adalah keamanan yang digunakan untuk melindungi API agar tidak disalahgunakan oleh orang yang tidak memiliki hak akses.</p>
                <div style="background:#ffffff;color:#111111;border-radius:18px;padding:20px 26px;box-shadow:0 16px 36px rgba(0,0,0,0.2);">
                  <div style="font-size:16.5px;font-weight:800;color:#a30d24;margin-bottom:10px;">Mengapa Keamanan API Penting?</div>
                  <ol style="padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;color:#1c1917;">
                    <li>Aplikasi modern saling bertukar data melalui API.</li>
                    <li>API menghubungkan aplikasi mobile, website, dan server.</li>
                    <li>API dapat menjadi celah keamanan jika tidak dilindungi.</li>
                    <li>Data pengguna harus dijaga dari akses yang tidak sah.</li>
                    <li>Keamanan API diperlukan untuk menjaga kerahasiaan, integritas, dan ketersediaan data.</li>
                  </ol>
                </div>
              </div>
              <div class="divider-right-card">
                <div class="divider-icon-circle" style="background:linear-gradient(135deg,#c8102e,#66c9d5);">${SVG.lock('#fff', 40)}</div>
                <div style="text-align:center;font-size:16.5px;font-weight:800;color:#17243b;margin-bottom:16px;">Yang akan dibahas</div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:15px;color:#1c1917;">
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Peta risiko OWASP API Top 10</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Autentikasi vs otorisasi</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;BOLA: serangan, kode, mitigasi</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Failure scenario &amp; kontrol</li>
                </ul>
              </div>
            </div>
            <div class="divider-footer">
              <span>Sistem Terdistribusi &nbsp;|&nbsp; ITSK RS dr. Soepraoen Malang &nbsp;|&nbsp; Kelompok 6</span>
              <span style="font-weight:700;">3</span>
            </div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // SLIDE 4 — OWASP API SECURITY TOP 10
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: '10 Risiko Keamanan API Berdasarkan OWASP 2023',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: '10 Risiko Keamanan API Berdasarkan OWASP 2023',
        subtitle: 'Daftar risiko API paling umum. Hampir semuanya soal akses, bukan soal "peretasan canggih"',
        pageNum: 4,
        dotIdx: 0,
        source: 'Sumber: OWASP API Security Top 10 – 2023 (api-security.owasp.org)',
        body: `
          <div class="owasp-grid">
            <div class="owasp-card focus-highlight">
              <div class="owasp-card-title">API1 – Broken Object Level Authorization (BOLA)</div>
              <div class="owasp-card-desc">Server tidak memeriksa kepemilikan objek; ID pesanan yang diganti dapat membuka data orang lain.</div>
            </div>
            <div class="owasp-card focus-highlight">
              <div class="owasp-card-title">API2 – Broken Authentication</div>
              <div class="owasp-card-desc">Login atau token yang lemah memungkinkan identitas pengguna disalahgunakan.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API3 – Broken Object Property Level Authorization</div>
              <div class="owasp-card-desc">Pengguna dapat membaca atau mengubah field yang bukan haknya, misalnya harga produk.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API4 – Unrestricted Resource Consumption</div>
              <div class="owasp-card-desc">Tanpa batas request dan ukuran data, layanan dapat kehabisan sumber daya.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API5 – Broken Function Level Authorization</div>
              <div class="owasp-card-desc">Pengguna dapat menjalankan fungsi yang bukan haknya, seperti fitur admin.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API6 – Unrestricted Access to Sensitive Business Flows</div>
              <div class="owasp-card-desc">Alur bisnis disalahgunakan, misalnya pemesanan otomatis dalam jumlah berlebihan.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API7 – Server Side Request Forgery (SSRF)</div>
              <div class="owasp-card-desc">Input membuat server mengakses alamat internal yang seharusnya tidak terbuka.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API8 – Security Misconfiguration</div>
              <div class="owasp-card-desc">Konfigurasi keliru dapat membuka data atau informasi error yang sensitif.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API9 – Improper Inventory Management</div>
              <div class="owasp-card-desc">Endpoint lama yang terlupakan tetap aktif dan berisiko tidak aman.</div>
            </div>
            <div class="owasp-card">
              <div class="owasp-card-title">API10 – Unsafe Consumption of APIs</div>
              <div class="owasp-card-desc">Data dari API pihak ketiga digunakan tanpa validasi yang memadai.</div>
            </div>
          </div>
          <div class="owasp-focus-bar">
            <strong>Fokus presentasi: BOLA</strong> — token yang sah tetap harus disertai pemeriksaan hak pengguna atas setiap objek.
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 5 — AUTENTIKASI VS OTORISASI (+ ANIMATED FLOW)
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'Autentikasi vs Otorisasi',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: 'Autentikasi vs Otorisasi',
        subtitle: 'Dua pertanyaan berbeda yang sering tertukar',
        pageNum: 5,
        dotIdx: 0,
        body: `
          <div class="s5-cols">
            <div class="s5-card">
              <div class="s5-card-head" style="background:linear-gradient(135deg,#c8102e,#a30d24);">
                <span style="font-size:18px;font-weight:800;">Autentikasi (AuthN)</span>
                <span style="font-size:13.5px;">"Kamu itu siapa?"</span>
              </div>
              <div class="s5-card-body" style="padding:12px 18px;gap:7px;font-size:12.5px;">
                <div><strong>Analogi HP:</strong> HP meminta PIN atau sidik jari untuk memastikan bahwa orang yang membuka HP adalah pemiliknya.</div>
                <div><strong>Autentikasi:</strong> Memasukkan PIN HP untuk membuktikan bahwa kita adalah pemiliknya.</div>
                <div><strong style="color:#5c5650;">Contoh di API:</strong> Login password + OTP, sidik jari, token yang sah.</div>
                <div class="s5-fail-pill" style="background:#fdf2f3;color:#c8102e;padding:7px 12px;font-size:12.5px;">Gagal = 401 Unauthorized</div>
              </div>
            </div>
            <div class="s5-card">
              <div class="s5-card-head" style="background:linear-gradient(135deg,#f0ad65,#d97706);">
                <span style="font-size:18px;font-weight:800;">Otorisasi (AuthZ)</span>
                <span style="font-size:13.5px;">"Kamu boleh apa?"</span>
              </div>
              <div class="s5-card-body" style="padding:12px 18px;gap:7px;font-size:12.5px;">
                <div><strong>Analogi HP:</strong> Setelah HP terbuka, tidak semua aplikasi atau fitur bisa diakses. Ada fitur yang membutuhkan izin tertentu.</div>
                <div><strong>Otorisasi:</strong> Menentukan aplikasi atau fitur apa saja yang boleh kita akses.</div>
                <div><strong style="color:#5c5650;">Contoh di API:</strong> Scope (Batasan Izin), peran (role), dan <strong>kepemilikan data</strong>.</div>
                <div class="s5-fail-pill" style="background:#fff7ed;color:#b45309;padding:7px 12px;font-size:12.5px;">Gagal = 403 Forbidden</div>
              </div>
            </div>
          </div>
          <div style="margin-top:10px;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
              <span style="font-size:14px;font-weight:800;color:#101827;">Urutan pemeriksaan di server</span>
              <div style="display:flex;gap:6px;">
                <button type="button" id="s5-mode-safe" class="anim-btn anim-btn-primary" style="padding:3px 10px;font-size:11px;">✓ Kondisi Aman</button>
                <button type="button" id="s5-mode-bola" class="anim-btn" style="padding:3px 10px;font-size:11px;">⚠ Kondisi Rentan BOLA</button>
              </div>
            </div>
            <div class="s5-flow" style="margin-top:4px;">
              <div id="s5-node-1" class="s5-flow-box" style="background:#5c5650;padding:11px 8px;font-size:12.5px;">1. Request Masuk</div>
              <span id="s5-arr-1" class="s5-arrow">→</span>
              <div id="s5-node-2" class="s5-flow-box" style="background:linear-gradient(135deg,#c8102e,#c8102e);padding:11px 8px;font-size:12.5px;">2. AuthN: Token Sah?</div>
              <span id="s5-arr-2" class="s5-arrow">→</span>
              <div id="s5-node-3" class="s5-flow-box" style="background:linear-gradient(135deg,#7a0c1e,#14b8a6);padding:11px 8px;font-size:12.5px;">3. AuthZ: Scope Cukup?</div>
              <span id="s5-arr-3" class="s5-arrow">→</span>
              <div id="s5-node-4" class="s5-flow-box" style="background:linear-gradient(135deg,#d97706,#b45309);padding:11px 8px;font-size:12.5px;">4. AuthZ: Data Milik Dia? ⚠</div>
              <span id="s5-arr-4" class="s5-arrow">→</span>
              <div id="s5-node-5" class="s5-flow-box" style="background:linear-gradient(135deg,#059669,#10b981);padding:11px 8px;font-size:12.5px;">5. Kirim Data (200 OK)</div>
            </div>
            <div class="anim-controls-bar">
              <div id="s5-caption" class="anim-caption"></div>
              <span id="s5-progress" class="anim-progress-pill">Tahap 1 dari 5</span>
              <div class="anim-controls-btns">
                <button type="button" id="s5-prev" class="anim-btn">◀ Tahap Sebelumnya</button>
                <button type="button" id="s5-next" class="anim-btn">Tahap Selanjutnya ▶</button>
                <button type="button" id="s5-stop" class="anim-btn anim-btn-stop">⏹ Stop</button>
                <button type="button" id="s5-replay" class="anim-btn anim-btn-primary">↻ Putar Ulang</button>
              </div>
            </div>
            <div style="text-align:center;font-size:12px;color:#dc2626;margin-top:5px;">BOLA terjadi ketika langkah ke-4 dilewati: server hanya mengecek "sudah login?" &nbsp;|&nbsp; <strong>AuthN = Identitas (401) • AuthZ = Hak Akses (403)</strong></div>
          </div>
        `
      }),
      onMount: () => {
        let isBolaMode = false;
        const safeCaptions = [
          '1. Request masuk ke server menuju endpoint /api/invoices/102.',
          '2. AuthN: Server memeriksa keaslian token. Jika tidak valid → 401 Unauthorized.',
          '3. AuthZ (Scope): Server memeriksa izin scope. Jika kurang → 403 Forbidden.',
          '4. AuthZ (Kepemilikan): Cek apakah owner == req.user.sub! Jika bukan miliknya → 403 Forbidden.',
          '5. Semua pemeriksaan lolos! Server mengirimkan data dengan aman (200 OK).'
        ];
        const bolaCaptions = [
          '1. Request masuk ke server: Andi meminta /api/invoices/102.',
          '2. AuthN: Token Andi sah (sudah login) → lolos.',
          '3. AuthZ (Scope): Scope invoice:read cukup → lolos.',
          '4. DILEWATI! Server tidak mengecek kepemilikan objek → CELAH BOLA TERJADI!',
          '5. BAHAYA: Data tagihan milik Sari tetap dikirim ke Andi (200 OK Bocor)!'
        ];

        const ctrl = window.DiagramAnimator.create({
          totalSteps: 5,
          intervalMs: 1300,
          ids: { prev: 's5-prev', next: 's5-next', stop: 's5-stop', replay: 's5-replay', progress: 's5-progress' },
          onRender: (step) => {
            for (let i = 1; i <= 5; i++) {
              const node = document.getElementById(`s5-node-${i}`);
              if (!node) continue;
              node.classList.remove('state-pending', 'state-done', 'state-active', 'state-bypass');
              if (isBolaMode && i === 4 && step >= 4) {
                node.classList.add('state-bypass');
              } else if (i < step) {
                node.classList.add('state-done');
              } else if (i === step) {
                node.classList.add('state-active');
              } else {
                node.classList.add('state-pending');
              }
            }
            for (let a = 1; a <= 4; a++) {
              const arr = document.getElementById(`s5-arr-${a}`);
              if (!arr) continue;
              arr.classList.remove('arrow-active', 'arrow-done');
              if (a === step - 1 || (step === 1 && a === 1)) arr.classList.add('arrow-active');
              else if (a < step) arr.classList.add('arrow-done');
            }
            const cap = document.getElementById('s5-caption');
            if (cap) {
              const txt = (isBolaMode ? bolaCaptions : safeCaptions)[step - 1];
              cap.innerHTML = isBolaMode && step >= 4 ? `<strong style="color:#dc2626;">${txt}</strong>` : txt;
            }
          }
        });

        const btnSafe = document.getElementById('s5-mode-safe');
        const btnBola = document.getElementById('s5-mode-bola');
        btnSafe?.addEventListener('click', () => {
          isBolaMode = false;
          btnSafe.classList.add('anim-btn-primary');
          btnBola?.classList.remove('anim-btn-primary');
          ctrl.refresh();
        });
        btnBola?.addEventListener('click', () => {
          isBolaMode = true;
          btnBola.classList.add('anim-btn-primary');
          btnSafe?.classList.remove('anim-btn-primary');
          ctrl.refresh();
        });
      }
    },

    // ========================================================================
    // SLIDE 6 — BOLA (+ DEMO A)
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'BOLA: Broken Object Level Authorization',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: 'BOLA: Broken Object Level Authorization',
        subtitle: 'API menerima ID objek dari client, tetapi tidak memeriksa apakah pengguna berhak atas objek itu',
        pageNum: 6,
        dotIdx: 0,
        source: 'Sumber: OWASP API1:2023 BOLA',
        demoBtn: demoTrigger('bola', 'Coba Simulasi BOLA', 'trigger-orange'),
        body: `
          <div class="s6-grid">
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div class="pdf-card" style="padding:24px 26px;flex:1;">
                <h3 style="font-size:21px;font-weight:800;color:#1e40af;margin-bottom:12px;">Apa Itu BOLA?</h3>
                <p style="font-size:16.5px;line-height:1.55;color:#1c1917;">BOLA adalah celah keamanan API yang memungkinkan pengguna mengakses data milik pengguna lain karena server tidak memeriksa apakah pengguna tersebut memiliki hak atas data yang diminta.</p>
              </div>
              <div class="pdf-card" style="padding:22px 26px;background:#fdf2f3;border:1.5px solid #fca5a5;flex:0.85;">
                <h4 style="font-size:16px;font-weight:800;color:#1e40af;margin-bottom:10px;">Contoh di domain lain</h4>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;font-size:14.5px;color:#1c1917;">
                  <li><span style="color:#c8102e;">●</span> &nbsp;Rumah sakit: <code style="color:#dc2626;">/patients/</code> <strong>501</strong> diganti <code style="color:#dc2626;">/patients/</code> <strong>502</strong> lalu rekam medis orang lain terbuka.</li>
                  <li><span style="color:#c8102e;">●</span> &nbsp;Marketplace: <code style="color:#dc2626;">/orders/</code> <strong>9001</strong> diganti, alamat dan nomor HP pembeli lain bocor.</li>
                </ul>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div class="pdf-code-window" style="flex:1;">
                <div class="pdf-code-top">
                  <div class="pdf-mac-dots"><span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span></div>
                  <span class="pdf-code-lang">HTTP</span>
                </div>
<pre class="pdf-code-pre"><span class="code-cmt"># Request penyerang (token milik Andi)</span>
GET /api/invoices/102 HTTP/1.1
Host: api.kampus.id
Authorization: Bearer eyJhbGciOi...

<span class="code-cmt"># Response server yang RENTAN</span>
HTTP/1.1 200 OK
<span class="code-highlight-red">{ "id": 102, "owner": "sari",
  "item": "UKT Semester 5",
  "amount": 3500000 }</span></pre>
              </div>
              <div class="pdf-card" style="padding:20px 24px;border:2px solid #ef4444;flex:0.85;">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
                  <span style="width:34px;height:34px;border-radius:50%;background:#dc2626;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;">✕</span>
                  <h4 style="font-size:18px;font-weight:800;color:#dc2626;">Dampak</h4>
                </div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;font-size:14.5px;color:#1c1917;">
                  <li><span style="color:#dc2626;">●</span> &nbsp;Pelanggaran <strong>privasi</strong> &amp; kerahasiaan data pengguna</li>
                  <li><span style="color:#dc2626;">●</span> &nbsp;Data bisa <strong>diubah/dihapus</strong> , bukan hanya dibaca</li>
                  <li><span style="color:#dc2626;">●</span> &nbsp;Reputasi institusi turun; potensi sanksi hukum</li>
                </ul>
              </div>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 7 — DIAGRAM SERANGAN BOLA (SEQUENCE) (+ ANIMASI 8 LANGKAH)
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'Diagram Serangan BOLA (Sequence)',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: 'Diagram Serangan BOLA (Sequence)',
        subtitle: 'Digambar ulang dan diberi anotasi: token valid, tetapi pemilik objek tidak dicek',
        pageNum: 7,
        dotIdx: 0,
        body: `
          <div style="display:grid;grid-template-columns:1.85fr 0.85fr;gap:18px;flex:1;align-items:stretch;">
            <div style="display:flex;flex-direction:column;justify-content:space-between;">
              <svg viewBox="0 0 820 465" width="100%" height="445" style="overflow:visible;">
                <defs>
                  <marker id="arr-blk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#1c1917"/></marker>
                  <marker id="arr-grn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#16a34a"/></marker>
                  <marker id="arr-red" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>
                </defs>
                <!-- Actors -->
                <rect x="20" y="4" width="160" height="40" rx="12" fill="#c8102e"/>
                <text x="100" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">App Andi (Mobile)</text>
                <rect x="330" y="4" width="160" height="40" rx="12" fill="#f0ad65"/>
                <text x="410" y="29" text-anchor="middle" fill="#101827" font-size="13.5" font-weight="700">API Server</text>
                <rect x="640" y="4" width="160" height="40" rx="12" fill="#17243b"/>
                <text x="720" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Database</text>

                <!-- Lifelines -->
                <line x1="100" y1="46" x2="100" y2="455" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>
                <line x1="410" y1="46" x2="410" y2="455" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>
                <line x1="720" y1="46" x2="720" y2="455" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>

                <g id="s7-step-1" class="seq-step-group">
                  <circle cx="85" cy="84" r="11" fill="#c8102e"/><text x="85" y="88" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">1</text>
                  <line x1="104" y1="84" x2="404" y2="84" stroke="#1c1917" stroke-width="2.2" marker-end="url(#arr-blk)"/>
                  <text x="255" y="76" text-anchor="middle" fill="#111111" font-size="12.5" font-weight="600">POST /login (andi)</text>
                </g>

                <g id="s7-step-2" class="seq-step-group">
                  <circle cx="426" cy="134" r="11" fill="#16a34a"/><text x="426" y="138" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">2</text>
                  <line x1="406" y1="134" x2="106" y2="134" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#arr-grn)"/>
                  <text x="255" y="126" text-anchor="middle" fill="#111111" font-size="12.5" font-weight="600">200 { access_token: JWT }</text>
                </g>

                <g id="s7-step-3" class="seq-step-group">
                  <circle cx="85" cy="184" r="11" fill="#c8102e"/><text x="85" y="188" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">3</text>
                  <line x1="104" y1="184" x2="404" y2="184" stroke="#1c1917" stroke-width="2.2" marker-end="url(#arr-blk)"/>
                  <text x="255" y="176" text-anchor="middle" fill="#111111" font-size="12.5" font-weight="600">GET /invoices/101 + Bearer</text>
                </g>

                <g id="s7-step-4" class="seq-step-group">
                  <circle cx="426" cy="234" r="11" fill="#16a34a"/><text x="426" y="238" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">4</text>
                  <line x1="406" y1="234" x2="106" y2="234" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#arr-grn)"/>
                  <text x="255" y="226" text-anchor="middle" fill="#111111" font-size="12.5" font-weight="600">200 tagihan Andi (sah)</text>
                </g>

                <g id="s7-step-5" class="seq-step-group">
                  <circle cx="85" cy="284" r="11" fill="#dc2626"/><text x="85" y="288" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">5</text>
                  <line x1="104" y1="284" x2="404" y2="284" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>
                  <text x="255" y="276" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">GET /invoices/102 (ID diganti!)</text>
                </g>

                <g id="s7-step-6" class="seq-step-group">
                  <circle cx="395" cy="334" r="11" fill="#dc2626"/><text x="395" y="338" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">6</text>
                  <line x1="414" y1="334" x2="714" y2="334" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-red)"/>
                  <text x="565" y="326" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="700">SELECT * WHERE id=102 (Tanpa cek owner!)</text>
                </g>

                <g id="s7-step-7" class="seq-step-group">
                  <circle cx="736" cy="384" r="11" fill="#dc2626"/><text x="736" y="388" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">7</text>
                  <line x1="716" y1="384" x2="416" y2="384" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#arr-red)"/>
                  <text x="565" y="376" text-anchor="middle" fill="#dc2626" font-size="12.5" font-weight="600">row milik Sari</text>
                </g>

                <g id="s7-step-8" class="seq-step-group">
                  <circle cx="426" cy="434" r="11" fill="#dc2626"/><text x="426" y="438" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">8</text>
                  <line x1="406" y1="434" x2="106" y2="434" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 5" marker-end="url(#arr-red)"/>
                  <text x="255" y="426" text-anchor="middle" fill="#dc2626" font-size="13" font-weight="800">⚠ 200 tagihan Sari BOCOR!</text>
                </g>
              </svg>

              <div class="anim-controls-bar" style="margin-top:4px;">
                <div id="s7-caption" class="anim-caption"></div>
                <span id="s7-progress" class="anim-progress-pill">Tahap 1 dari 8</span>
                <div class="anim-controls-btns">
                  <button type="button" id="s7-prev" class="anim-btn">◀ Tahap Sebelumnya</button>
                  <button type="button" id="s7-next" class="anim-btn">Tahap Selanjutnya ▶</button>
                  <button type="button" id="s7-stop" class="anim-btn anim-btn-stop">⏹ Stop</button>
                  <button type="button" id="s7-replay" class="anim-btn anim-btn-primary">↻ Putar Ulang</button>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div style="background:#dcfce7;border-left:5px solid #16a34a;border-radius:10px;padding:12px 14px;">
                <div style="font-size:14px;font-weight:800;color:#15803d;margin-bottom:4px;">Token Valid</div>
                <div style="font-size:12px;color:#1c1917;line-height:1.45;">Token Andi memang benar dan masih berlaku. Namun, token hanya membuktikan identitas Andi, bukan berarti Andi boleh melihat semua tagihan.</div>
              </div>
              <div style="background:#fee2e2;border-left:5px solid #dc2626;border-radius:10px;padding:12px 14px;">
                <div style="font-size:14px;font-weight:800;color:#b91c1c;margin-bottom:4px;">Yang Hilang (Langkah 6)</div>
                <div style="font-size:12px;color:#1c1917;line-height:1.45;">Inilah penyebab utama BOLA. Server tidak memeriksa apakah ID tagihan yang diminta benar-benar milik Andi.<br>Seharusnya server memeriksa:<br>• Siapa yang sedang login?<br>• Siapa pemilik tagihan?<br>• Apakah keduanya cocok?</div>
              </div>
              <div style="background:#fef3c7;border-left:5px solid #d97706;border-radius:10px;padding:12px 14px;">
                <div style="font-size:14px;font-weight:800;color:#b45309;margin-bottom:4px;">Deteksi</div>
                <div style="font-size:12px;color:#1c1917;line-height:1.45;">Sistem bisa memantau jika satu akun mencoba mengakses banyak ID tagihan yang berbeda dalam waktu singkat. Aktivitas tersebut bisa menjadi tanda adanya percobaan penyalahgunaan akses.</div>
              </div>
            </div>
          </div>
        `
      }),
      onMount: () => {
        const captions = [
          'Langkah 1: App Andi mengirim request login (POST /login).',
          'Langkah 2: Server membalas 200 OK dengan access_token JWT milik Andi.',
          'Langkah 3: Andi meminta tagihannya sendiri (GET /invoices/101 + Bearer).',
          'Langkah 4: Server mengembalikan tagihan Andi (akses sah).',
          'Langkah 5 (BOLA!): Andi mengganti ID URL menjadi /invoices/102!',
          'Langkah 6 (Celah!): API Server query id=102 TANPA memeriksa owner == sub!',
          'Langkah 7: Database mengembalikan baris tagihan milik Sari.',
          'Langkah 8 (PERINGATAN!): Server membalas 200 OK — Tagihan Sari BOCOR ke Andi!'
        ];

        window.DiagramAnimator.create({
          totalSteps: 8,
          intervalMs: 1200,
          ids: { prev: 's7-prev', next: 's7-next', stop: 's7-stop', replay: 's7-replay', progress: 's7-progress' },
          onRender: (step) => {
            for (let i = 1; i <= 8; i++) {
              const g = document.getElementById(`s7-step-${i}`);
              if (!g) continue;
              g.classList.remove('seq-pending', 'seq-done', 'seq-active', 'seq-danger-active');
              if (i < step) g.classList.add('seq-done');
              else if (i === step) g.classList.add(i >= 5 ? 'seq-danger-active' : 'seq-active');
              else g.classList.add('seq-pending');
            }
            const cap = document.getElementById('s7-caption');
            if (cap) {
              const txt = captions[step - 1];
              cap.innerHTML = step >= 5 ? `<strong style="color:#dc2626;">${txt}</strong>` : txt;
            }
          }
        });
      }
    },

    // ========================================================================
    // SLIDE 8 — MITIGASI BOLA (+ DEMO A)
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'Mitigasi BOLA: Cek Kepemilikan di Setiap Objek',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: 'Mitigasi BOLA: Cek Kepemilikan di Setiap Objek',
        subtitle: 'Prinsip: jangan percaya ID dari client; ambil identitas dari token',
        pageNum: 8,
        dotIdx: 0,
        source: 'Sumber: OWASP API1:2023 - rekomendasi pencegahan',
        demoBtn: demoTrigger('bola', 'Uji Mode Rentan vs Aman', 'trigger-orange'),
        body: `
          <div style="display:grid;grid-template-columns:0.85fr 1.25fr;gap:24px;flex:1;align-items:stretch;">
            <div style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <h3 style="font-size:19px;font-weight:800;color:#1e40af;margin-bottom:14px;">Cara Mencegah BOLA</h3>
                <ol style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:14.5px;color:#1c1917;">
                  <li><strong>1. Periksa pemilik data:</strong> Pastikan data yang diminta benar-benar milik pengguna.</li>
                  <li><strong>2. Periksa token:</strong> Ambil identitas pengguna dari token login.</li>
                  <li><strong>3. Gunakan ID acak:</strong> Agar ID data tidak mudah ditebak.</li>
                  <li><strong>4. Lakukan pengujian:</strong> Pastikan pengguna tidak bisa membuka data orang lain.</li>
                  <li><strong>5. Batasi akses:</strong> Berikan izin sesuai hak pengguna.</li>
                  <li><strong>6. Catat aktivitas:</strong> Simpan riwayat akses data.</li>
                </ol>
              </div>
              <div style="background:#dcfce7;border-radius:12px;padding:14px 18px;font-size:13.5px;color:#14532d;">
                <strong>Ingat:</strong> Pengguna hanya boleh mengakses data miliknya sendiri, meskipun sudah berhasil login.
              </div>
            </div>
            <div class="pdf-code-window" style="font-size:13px;">
              <div class="pdf-code-top">
                <div class="pdf-mac-dots"><span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span></div>
                <span class="pdf-code-lang">Node.js / Express (contoh konsep)</span>
              </div>
<pre class="pdf-code-pre"><span class="code-cmt-muted">// RENTAN: hanya cek "sudah login?"</span>
<span class="code-highlight-red">app.get('/invoices/:id', auth, async (req, res) =&gt; {
  const inv = await db.invoice.findById(req.params.id);
  res.json(inv);   <span class="code-cmt-muted">// siapa pun yang login bisa baca</span>
});</span>

<span class="code-cmt">// AMAN: cek kepemilikan per objek</span>
<span class="code-highlight-green">app.get('/invoices/:id', auth, async (req, res) =&gt; {
  const inv = await db.invoice.findOne({
    id: req.params.id,
    ownerId: req.user.sub   <span class="code-cmt">// dari token, bukan dari client</span>
  });
  if (!inv) return res.sendStatus(403);
  res.json(inv);
});</span>

<span class="code-cmt-muted">// Tes otomatis (contoh ide)
// token Andi -&gt; GET /invoices/102  =&gt; harapan: 403</span></pre>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 9 — FAILURE SCENARIO (+ DEMO A)
    // ========================================================================
    {
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'Failure Scenario: Skrip Enumerasi ID (Percobaan Mengakses Banyak ID)',
      html: contentShell({
        accent: 'orange',
        pill: 'BAGIAN 1 | API SECURITY',
        title: 'Failure Scenario: Skrip Enumerasi ID (Percobaan Mengakses Banyak ID)',
        subtitle: 'Apa yang gagal, dampaknya, cara mendeteksi, dan cara menangani',
        pageNum: 9,
        dotIdx: 0,
        source: 'Sumber: OWASP API Security Top 10 – 2023',
        demoBtn: practiceTrigger('api-enumeration'),
        body: `
          <div class="s9-grid">
            <div class="s9-col">
              <div class="s9-head" style="background:#dc2626;">1. Apa yang gagal?</div>
              <div class="s9-body">Endpoint <code>/invoices/:id</code> tidak mengecek pemilik. Skrip penyerang memanggil id 1 sampai 5000 memakai satu token sah.</div>
            </div>
            <div class="s9-col">
              <div class="s9-head" style="background:#7a0c1e;">2. Dampak</div>
              <div class="s9-body">Tagihan dan data pribadi ribuan mahasiswa bocor. Risiko privasi, reputasi, dan tuntutan hukum.</div>
            </div>
            <div class="s9-col">
              <div class="s9-head" style="background:#c8102e;">3. Cara mendeteksi</div>
              <div class="s9-body">Log: satu akun mengakses banyak ID berbeda. Lonjakan 403/404. Alarm rate limit dan anomali trafik.</div>
            </div>
            <div class="s9-col">
              <div class="s9-head" style="background:#c8102e;">4. Cara menangani</div>
              <div class="s9-body">Patch cek kepemilikan, cabut token akun, terapkan rate limit, audit data yang terlanjur diakses, beri notifikasi.</div>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 10 — PEMBATAS BAGIAN 2: OAUTH 2.0
    // ========================================================================
    {
      section: 'BAGIAN 2 • OAUTH 2.0',
      theme: 'oauth',
      title: 'Bagian 2: OAuth 2.0',
      html: `
        <div class="pdf-slide slide-divider divider-blue">
          <div class="divider-circle-big"></div>
          <div class="divider-circle-top"></div>
          <div class="divider-circle-br"></div>
          <div class="divider-dots"></div>
          <div class="divider-inner">
            <div><span class="divider-pill" style="color:#7a0c1e;">BAGIAN 2 DARI 3 | PEMBATAS MATERI</span></div>
            <div class="divider-main-grid">
              <div style="display:flex;flex-direction:column;justify-content:space-between;gap:56px;">
                <div>
                  <h1 class="divider-h1">OAuth 2.0</h1>
                  <p class="divider-lead">Cara aplikasi mendapat izin terbatas ke API atas nama pengguna, tanpa memegang password.</p>
                </div>
                <div style="background:#ffffff;color:#111111;border-radius:16px;padding:18px 24px;box-shadow:0 16px 36px rgba(0,0,0,0.2);">
                  <div style="font-size:11px;font-weight:800;color:#7a0c1e;letter-spacing:0.04em;margin-bottom:4px;">PERTANYAAN KUNCI</div>
                  <div style="font-size:17px;font-weight:700;color:#111111;">Bagaimana aplikasi mendapat izin <span style="color:#c8102e;">tanpa</span> pernah mengetahui password pengguna?</div>
                </div>
              </div>
              <div class="divider-right-card">
                <div class="divider-icon-circle" style="background:#c8102e;">${SVG.key('#fff', 40)}</div>
                <div style="text-align:center;font-size:16.5px;font-weight:800;color:#7a0c1e;margin-bottom:16px;">Yang akan dibahas</div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:15px;color:#1c1917;">
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;4 peran dalam OAuth 2.0</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Access token, refresh token, scope</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Authorization Code + PKCE</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Penerapan Flutter &amp; web</li>
                </ul>
              </div>
            </div>
            <div class="divider-footer">
              <span>Sistem Terdistribusi &nbsp;|&nbsp; ITSK RS dr. Soepraoen Malang &nbsp;|&nbsp; Kelompok 6</span>
              <span style="font-weight:700;">10</span>
            </div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // SLIDE 11 — ISTILAH KUNCI OAUTH 2.0 (+ DEMO C)
    // ========================================================================
    {
      section: 'BAGIAN 2 • OAUTH 2.0',
      theme: 'oauth',
      title: 'Istilah Kunci OAuth 2.0',
      html: contentShell({
        accent: 'blue',
        pill: 'BAGIAN 2 | OAUTH 2.0',
        title: 'Istilah Kunci OAuth 2.0',
        subtitle: 'Enam istilah yang paling sering muncul saat membaca dokumentasi',
        pageNum: 11,
        dotIdx: 1,
        source: 'Sumber: RFC 6749; Microsoft Entra - OAuth 2.0',
        body: `
          <div class="s11-list">
            <div class="s11-row"><div class="s11-term" style="background:#115e59;">Access token</div><div class="s11-def">Tiket untuk memanggil API. Berumur pendek (menit). Dikirim lewat header Authorization: Bearer.</div></div>
            <div class="s11-row"><div class="s11-term" style="background:#7a0c1e;">Refresh token</div><div class="s11-def">Dipakai meminta access token baru tanpa login ulang. Lebih panjang umurnya, simpan dengan sangat aman.</div></div>
            <div class="s11-row"><div class="s11-term" style="background:#7a0c1e;">Scope</div><div class="s11-def">Batas izin yang diminta, contoh invoice:read. Prinsip: minta seperlunya (least privilege).</div></div>
            <div class="s11-row"><div class="s11-term" style="background:#7a0c1e;">Expiry</div><div class="s11-def">Masa berlaku token. Membatasi kerusakan jika token bocor.</div></div>
            <div class="s11-row"><div class="s11-term" style="background:#7a0c1e;">Authorization code</div><div class="s11-def">Kode sementara sekali pakai yang ditukar menjadi token di back-channel.</div></div>
            <div class="s11-row"><div class="s11-term" style="background:#115e59;">Redirect URI</div><div class="s11-def">Alamat tujuan kode setelah login. Harus didaftarkan dan dicocokkan persis.</div></div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 12 — OAUTH 2.0: EMPAT PERAN UTAMA (+ DEMO C)
    // ========================================================================
    {
      section: 'BAGIAN 2 • OAUTH 2.0',
      theme: 'oauth',
      title: 'OAuth 2.0: Empat Peran Utama',
      html: contentShell({
        accent: 'blue',
        pill: 'BAGIAN 2 | OAUTH 2.0',
        title: 'OAuth 2.0: Empat Peran Utama',
        subtitle: 'Analogi: akun Google untuk aplikasi pihak ketiga',
        pageNum: 12,
        dotIdx: 1,
        source: 'Sumber: RFC 6749; Microsoft Learn - Autentikasi & otorisasi OAuth 2.0',
        demoBtn: practiceTrigger('oauth-roles'),
        body: `
          <div class="s12-main">
            <div class="s12-roles">
              <div class="s12-role-card">
                <div style="display:flex;align-items:center;gap:14px;">
                  <span style="width:52px;height:52px;border-radius:50%;background:#7a0c1e;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.user('#fff', 26)}</span>
                  <div>
                    <div style="font-size:17px;font-weight:800;color:#111111;">Resource Owner</div>
                    <div style="font-size:13px;color:#5c5650;">Pengguna pemilik data</div>
                  </div>
                </div>
                <div style="background:#f5f2ef;border:1px solid #99f6e4;border-radius:10px;padding:9px 14px;font-size:13px;color:#111111;"><strong>Contoh:</strong> &nbsp;Andi, mahasiswa</div>
              </div>
              <div class="s12-role-card">
                <div style="display:flex;align-items:center;gap:14px;">
                  <span style="width:52px;height:52px;border-radius:50%;background:#7a0c1e;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.phone('#fff', 26)}</span>
                  <div>
                    <div style="font-size:17px;font-weight:800;color:#111111;">Client</div>
                    <div style="font-size:13px;color:#5c5650;">Aplikasi yang minta akses</div>
                  </div>
                </div>
                <div style="background:#f5f2ef;border:1px solid #99f6e4;border-radius:10px;padding:9px 14px;font-size:13px;color:#111111;"><strong>Contoh:</strong> &nbsp;Aplikasi Flutter / web</div>
              </div>
              <div class="s12-role-card">
                <div style="display:flex;align-items:center;gap:14px;">
                  <span style="width:52px;height:52px;border-radius:50%;background:#115e59;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.key('#fff', 26)}</span>
                  <div>
                    <div style="font-size:17px;font-weight:800;color:#111111;">Authorization Server</div>
                    <div style="font-size:13px;color:#5c5650;">Penerbit token setelah login &amp; izin</div>
                  </div>
                </div>
                <div style="background:#f5f2ef;border:1px solid #99f6e4;border-radius:10px;padding:9px 14px;font-size:13px;color:#111111;"><strong>Contoh:</strong> &nbsp;auth.kampus.id (mis. Microsoft Entra)</div>
              </div>
              <div class="s12-role-card">
                <div style="display:flex;align-items:center;gap:14px;">
                  <span style="width:52px;height:52px;border-radius:50%;background:#14b8a6;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.server('#fff', 26)}</span>
                  <div>
                    <div style="font-size:17px;font-weight:800;color:#111111;">Resource Server</div>
                    <div style="font-size:13px;color:#5c5650;">API yang menyimpan data</div>
                  </div>
                </div>
                <div style="background:#f5f2ef;border:1px solid #99f6e4;border-radius:10px;padding:9px 14px;font-size:13px;color:#111111;"><strong>Contoh:</strong> &nbsp;Invoice API</div>
              </div>
            </div>
            <div style="background:#fae8ea;border-radius:16px;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="font-size:15px;font-weight:800;color:#7a0c1e;margin-bottom:8px;">Analogi: Akun Google untuk Aplikasi Pihak Ketiga</div>
                <p style="font-size:12.5px;color:#1c1917;line-height:1.45;margin-bottom:10px;">Pengguna memberi izin kepada aplikasi tanpa membagikan kata sandinya.</p>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;color:#1c1917;line-height:1.4;">
                  <div>• Authorization Server memproses login dan persetujuan pengguna.</div>
                  <div>• Scope membatasi data/aksi yang boleh diminta aplikasi.</div>
                  <div>• Client mengirim access token ke API; API tetap memeriksa izin.</div>
                  <div>• Token memiliki masa berlaku dan tidak berisi kata sandi pengguna.</div>
                </div>
              </div>
              <div style="font-size:12.5px;color:#1c1917;margin-top:8px;"><strong>Intinya:</strong> OAuth 2.0 mengatur delegasi akses; OIDC menambahkan identitas/login.</div>
            </div>
          </div>
          <div style="margin-top:14px;background:#f5f2ef;border:1.5px solid #5eead4;border-radius:12px;padding:13px 20px;font-size:13.5px;color:#111111;">
            <strong style="color:#7a0c1e;">Catatan penting:</strong> OAuth 2.0 menjawab "aplikasi <strong>boleh</strong> mengakses apa?" (otorisasi). Untuk "siapa pengguna?" (login/identitas) dipakai <strong style="color:#7a0c1e;">OpenID Connect</strong> yang berjalan di atas OAuth 2.0.
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 13 — ALUR AUTHORIZATION CODE + PKCE (SEQUENCE) (+ DEMO C)
    // ========================================================================
    {
      section: 'BAGIAN 2 • OAUTH 2.0',
      theme: 'oauth',
      title: 'Alur Authorization Code + PKCE (Sequence)',
      html: contentShell({
        accent: 'blue',
        pill: 'BAGIAN 2 | OAUTH 2.0',
        title: 'Alur Authorization Code + PKCE (Sequence)',
        subtitle: 'Alur yang direkomendasikan untuk aplikasi web dan mobile yang melibatkan login pengguna',
        pageNum: 13,
        dotIdx: 1,
        source: 'Sumber: RFC 6749 & RFC 7636; Microsoft Entra - OAuth 2.0',
        demoBtn: demoTrigger('oauth', 'Mulai Simulasi PKCE', 'trigger-blue'),
        body: `
          <div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
            <svg viewBox="0 0 1160 440" width="100%" height="425">
              <defs>
                <marker id="o-blk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#111111"/></marker>
                <marker id="o-grn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#059669"/></marker>
              </defs>
              <!-- Actors (OAuth Teal & Deep Slate) -->
              <rect x="30" y="4" width="185" height="40" rx="12" fill="#2d2926"/>
              <text x="122" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Pengguna</text>

              <rect x="315" y="4" width="185" height="40" rx="12" fill="#7a0c1e"/>
              <text x="407" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Aplikasi (Web/Flutter)</text>

              <rect x="640" y="4" width="185" height="40" rx="12" fill="#115e59"/>
              <text x="732" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Auth Server</text>

              <rect x="925" y="4" width="185" height="40" rx="12" fill="#c8102e"/>
              <text x="1017" y="29" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="700">Resource API</text>

              <!-- Lifelines -->
              <line x1="122" y1="46" x2="122" y2="432" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>
              <line x1="407" y1="46" x2="407" y2="432" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>
              <line x1="732" y1="46" x2="732" y2="432" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>
              <line x1="1017" y1="46" x2="1017" y2="432" stroke="#78716c" stroke-width="2" stroke-dasharray="6 6"/>

              <g id="s13-step-1" class="seq-step-group">
                <circle cx="391" cy="84" r="11" fill="#7a0c1e"/><text x="391" y="88" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">1</text>
                <line x1="411" y1="84" x2="726" y2="84" stroke="#111111" stroke-width="2.2" marker-end="url(#o-blk)"/>
                <text x="570" y="76" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">/authorize + code_challenge + scope</text>
              </g>

              <g id="s13-step-2" class="seq-step-group">
                <circle cx="748" cy="132" r="11" fill="#7a0c1e"/><text x="748" y="136" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">2</text>
                <line x1="728" y1="132" x2="128" y2="132" stroke="#111111" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#o-blk)"/>
                <text x="425" y="124" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">tampilkan login &amp; persetujuan</text>
              </g>

              <g id="s13-step-3" class="seq-step-group">
                <circle cx="106" cy="180" r="11" fill="#7a0c1e"/><text x="106" y="184" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">3</text>
                <line x1="126" y1="180" x2="726" y2="180" stroke="#111111" stroke-width="2.2" marker-end="url(#o-blk)"/>
                <text x="425" y="172" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">login + izinkan (consent)</text>
              </g>

              <g id="s13-step-4" class="seq-step-group">
                <circle cx="748" cy="228" r="11" fill="#7a0c1e"/><text x="748" y="232" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">4</text>
                <line x1="728" y1="228" x2="413" y2="228" stroke="#111111" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#o-blk)"/>
                <text x="570" y="220" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">redirect + authorization code</text>
              </g>

              <g id="s13-step-5" class="seq-step-group">
                <circle cx="391" cy="276" r="11" fill="#c8102e"/><text x="391" y="280" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">5</text>
                <line x1="411" y1="276" x2="726" y2="276" stroke="#111111" stroke-width="2.2" marker-end="url(#o-blk)"/>
                <text x="570" y="268" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">/token + code + code_verifier</text>
              </g>

              <g id="s13-step-6" class="seq-step-group">
                <circle cx="748" cy="324" r="11" fill="#c8102e"/><text x="748" y="328" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">6</text>
                <line x1="728" y1="324" x2="413" y2="324" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#o-grn)"/>
                <text x="570" y="316" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">access_token (+ refresh_token)</text>
              </g>

              <g id="s13-step-7" class="seq-step-group">
                <circle cx="391" cy="372" r="11" fill="#7a0c1e"/><text x="391" y="376" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">7</text>
                <line x1="411" y1="372" x2="1011" y2="372" stroke="#111111" stroke-width="2.2" marker-end="url(#o-blk)"/>
                <text x="710" y="364" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">GET /invoices &nbsp;Bearer access_token</text>
              </g>

              <g id="s13-step-8" class="seq-step-group">
                <circle cx="1033" cy="418" r="11" fill="#059669"/><text x="1033" y="422" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">8</text>
                <line x1="1013" y1="418" x2="413" y2="418" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#o-grn)"/>
                <text x="710" y="410" text-anchor="middle" fill="#111111" font-size="13" font-weight="600">200 data (token divalidasi dulu)</text>
              </g>
            </svg>
            <div class="anim-controls-bar" style="margin-top:2px;">
              <div id="s13-caption" class="anim-caption"></div>
              <span id="s13-progress" class="anim-progress-pill">Tahap 1 dari 8</span>
              <div class="anim-controls-btns">
                <button type="button" id="s13-prev" class="anim-btn">◀ Tahap Sebelumnya</button>
                <button type="button" id="s13-next" class="anim-btn">Tahap Selanjutnya ▶</button>
                <button type="button" id="s13-stop" class="anim-btn anim-btn-stop">⏹ Stop</button>
                <button type="button" id="s13-replay" class="anim-btn anim-btn-primary">↻ Putar Ulang</button>
              </div>
            </div>
            <div style="display:flex;gap:12px;margin-top:4px;">
              <span style="background:#7a0c1e;color:#fff;padding:4px 14px;border-radius:999px;font-size:11.5px;font-weight:700;">A Minta izin (1-4)</span>
              <span style="background:#c8102e;color:#fff;padding:4px 14px;border-radius:999px;font-size:11.5px;font-weight:700;">B Tukar kode jadi token (5-6)</span>
              <span style="background:#059669;color:#fff;padding:4px 14px;border-radius:999px;font-size:11.5px;font-weight:700;">C Pakai token (7-8)</span>
            </div>
          </div>
        `
      }),
      onMount: () => {
        const captions = [
          '1. Aplikasi mengarahkan ke /authorize disertai code_challenge (PKCE) & scope.',
          '2. Auth Server menampilkan halaman login dan persetujuan izin (consent).',
          '3. Pengguna login dan menyetujui scope yang diminta aplikasi.',
          '4. Auth Server me-redirect kembali dengan authorization code sekali pakai.',
          '5. Aplikasi menukar code + code_verifier asli ke endpoint /token.',
          '6. Auth Server memverifikasi PKCE lalu menerbitkan access_token & refresh_token.',
          '7. Aplikasi memanggil Resource API dengan header Authorization: Bearer.',
          '8. Resource API memvalidasi token dan mengembalikan data (200 OK).'
        ];
        window.DiagramAnimator.create({
          totalSteps: 8,
          intervalMs: 1200,
          ids: { prev: 's13-prev', next: 's13-next', stop: 's13-stop', replay: 's13-replay', progress: 's13-progress' },
          onRender: (step) => {
            for (let i = 1; i <= 8; i++) {
              const g = document.getElementById(`s13-step-${i}`);
              if (!g) continue;
              g.classList.remove('seq-pending', 'seq-done', 'seq-active');
              if (i < step) g.classList.add('seq-done');
              else if (i === step) g.classList.add('seq-active');
              else g.classList.add('seq-pending');
            }
            const cap = document.getElementById('s13-caption');
            if (cap) cap.textContent = captions[step - 1];
          }
        });
      }
    },

    // ========================================================================
    // SLIDE 14 — PENERAPAN DI WEB DAN MOBILE (FLUTTER) (+ DEMO C)
    // ========================================================================
    {
      section: 'BAGIAN 2 • OAUTH 2.0',
      theme: 'oauth',
      title: 'Penerapan di Web dan Mobile (Flutter)',
      html: contentShell({
        accent: 'blue',
        pill: 'BAGIAN 2 | OAUTH 2.0',
        title: 'Penerapan di Web dan Mobile (Flutter)',
        subtitle: 'Hubungan client - gateway - service - data, ditambah Authorization Server',
        pageNum: 14,
        dotIdx: 1,
        source: 'Sumber: RFC 8252; Microsoft Entra; Google Cloud API Gateway',
        body: `
          <div style="display:flex;flex-direction:column;gap:10px;flex:1;">
            <!-- Architecture Diagram (5 Animated Stages) -->
            <svg viewBox="0 0 1160 176" width="100%" height="168">
              <defs>
                <marker id="a-blk" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#111111"/></marker>
                <marker id="a-blu" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#7a0c1e"/></marker>
              </defs>
              <!-- Auth Server -->
              <rect x="315" y="4" width="195" height="52" rx="14" fill="#fff" stroke="#7a0c1e" stroke-width="2.5"/>
              <text x="425" y="36" text-anchor="middle" fill="#111111" font-size="15" font-weight="700">Auth Server</text>
              <circle cx="348" cy="30" r="9" fill="none" stroke="#7a0c1e" stroke-width="2.5"/>
              <line x1="354" y1="36" x2="364" y2="45" stroke="#7a0c1e" stroke-width="2.5"/>

              <!-- Bottom 4 nodes -->
              <rect x="10" y="96" width="205" height="68" rx="14" fill="#fff" stroke="#7a0c1e" stroke-width="2.5"/>
              <text x="112" y="135" text-anchor="middle" fill="#111111" font-size="15" font-weight="700">App Flutter / Web</text>

              <rect x="315" y="96" width="195" height="68" rx="14" fill="#fff" stroke="#c8102e" stroke-width="2.5"/>
              <text x="412" y="135" text-anchor="middle" fill="#111111" font-size="15" font-weight="700">API Gateway</text>

              <rect x="615" y="96" width="205" height="68" rx="14" fill="#fff" stroke="#7a0c1e" stroke-width="2.5"/>
              <text x="718" y="135" text-anchor="middle" fill="#111111" font-size="15" font-weight="700">Invoice Service</text>

              <rect x="920" y="96" width="205" height="68" rx="14" fill="#fff" stroke="#111111" stroke-width="2.5"/>
              <text x="1022" y="135" text-anchor="middle" fill="#111111" font-size="15" font-weight="700">Database</text>

              <!-- 5 Animated Flow Arrows -->
              <g id="s14-step-1" class="s14-node">
                <line x1="170" y1="94" x2="310" y2="36" stroke="#7a0c1e" stroke-width="2.4" stroke-dasharray="5 5" marker-end="url(#a-blu)"/>
                <text x="192" y="56" fill="#7a0c1e" font-size="12" font-weight="700">1. login OAuth + PKCE</text>
              </g>

              <g id="s14-step-2" class="s14-node">
                <line x1="217" y1="130" x2="310" y2="130" stroke="#111111" stroke-width="2.4" marker-end="url(#a-blk)"/>
                <text x="263" y="120" text-anchor="middle" fill="#111111" font-size="12" font-weight="700">2. Bearer</text>
              </g>

              <g id="s14-step-3" class="s14-node">
                <line x1="412" y1="94" x2="412" y2="61" stroke="#7a0c1e" stroke-width="2.2" stroke-dasharray="5 5" marker-end="url(#a-blu)"/>
                <text x="422" y="82" fill="#7a0c1e" font-size="12" font-weight="700">3. cek JWT/JWKS</text>
              </g>

              <g id="s14-step-4" class="s14-node">
                <line x1="512" y1="130" x2="610" y2="130" stroke="#111111" stroke-width="2.4" marker-end="url(#a-blk)"/>
                <text x="561" y="120" text-anchor="middle" fill="#111111" font-size="12" font-weight="700">4. forward + klaim</text>
              </g>

              <g id="s14-step-5" class="s14-node">
                <line x1="822" y1="130" x2="915" y2="130" stroke="#111111" stroke-width="2.4" marker-end="url(#a-blk)"/>
                <text x="868" y="120" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="800">5. owner = sub</text>
              </g>
            </svg>

            <div class="anim-controls-bar" style="margin-top:0;">
              <div id="s14-caption" class="anim-caption"></div>
              <span id="s14-progress" class="anim-progress-pill">Tahap 1 dari 5</span>
              <div class="anim-controls-btns">
                <button type="button" id="s14-prev" class="anim-btn">◀ Tahap Sebelumnya</button>
                <button type="button" id="s14-next" class="anim-btn">Tahap Selanjutnya ▶</button>
                <button type="button" id="s14-stop" class="anim-btn anim-btn-stop">⏹ Stop</button>
                <button type="button" id="s14-replay" class="anim-btn anim-btn-primary">↻ Putar Ulang</button>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1.15fr;gap:18px;flex:1;">
              <div class="pdf-code-window" style="font-size:11.5px;padding:12px 16px;">
                <div class="pdf-code-top">
                  <div class="pdf-mac-dots"><span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span></div>
                  <span class="pdf-code-lang">HTTP</span>
                </div>
<pre class="pdf-code-pre"><span class="code-cmt"># Request dari aplikasi</span>
GET /v1/invoices HTTP/1.1
Host: api.kampus.id
Authorization: Bearer eyJhbGciOi...

<span class="code-cmt"># Gagal: token tidak ada / salah</span>
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer error="invalid_token"

<span class="code-cmt"># Gagal: token sah, izin kurang</span>
HTTP/1.1 403 Forbidden</pre>
              </div>
              <div style="background:#f5f2ef;border:1.5px solid #5eead4;border-radius:16px;padding:16px 20px;display:flex;flex-direction:column;justify-content:center;">
                <h4 style="font-size:15.5px;font-weight:800;color:#7a0c1e;margin-bottom:10px;">Praktik aman di sisi client</h4>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:9px;font-size:13px;color:#111111;line-height:1.45;">
                  <li><span style="color:#7a0c1e;">●</span> &nbsp;<strong style="color:#7a0c1e;">Mobile:</strong> gunakan browser sistem, PKCE, dan penyimpanan token yang aman.</li>
                  <li><span style="color:#7a0c1e;">●</span> &nbsp;<strong style="color:#7a0c1e;">Web/SPA:</strong> gunakan PKCE dan hindari penyimpanan token yang mudah diakses skrip.</li>
                  <li><span style="color:#7a0c1e;">●</span> &nbsp;<strong style="color:#7a0c1e;">Gateway/service:</strong> validasi token dan batasi request; service tetap memeriksa kepemilikan objek.</li>
                </ul>
              </div>
            </div>
            <div style="background:#fae8ea;border:1px solid #fca5a5;border-radius:10px;padding:6px 14px;text-align:center;font-size:13px;font-weight:700;color:#7a0c1e;">
              PKCE (Proof Key for Code Exchange) – Metode Keamanan Tambahan pada OAuth 2.0.
            </div>
          </div>
        `
      }),
      onMount: () => {
        const captions = [
          '1. App Flutter/Web login ke Auth Server memakai OAuth 2.0 + PKCE lewat browser sistem.',
          '2. Aplikasi mengirim request ke API Gateway dengan header Authorization: Bearer.',
          '3. API Gateway memverifikasi JWT menggunakan public key (JWKS) dari Auth Server.',
          '4. API Gateway meneruskan request + klaim (sub, scope) ke Invoice Service.',
          '5. Invoice Service memeriksa kepemilikan objek (owner = sub) di Database (anti-BOLA).'
        ];
        window.DiagramAnimator.create({
          totalSteps: 5,
          intervalMs: 1250,
          ids: { prev: 's14-prev', next: 's14-next', stop: 's14-stop', replay: 's14-replay', progress: 's14-progress' },
          onRender: (step) => {
            for (let i = 1; i <= 5; i++) {
              const g = document.getElementById(`s14-step-${i}`);
              if (!g) continue;
              g.classList.remove('s14-pending', 's14-done', 's14-active');
              if (i < step) g.classList.add('s14-done');
              else if (i === step) g.classList.add('s14-active');
              else g.classList.add('s14-pending');
            }
            const cap = document.getElementById('s14-caption');
            if (cap) cap.textContent = captions[step - 1];
          }
        });
      }
    },

    // ========================================================================
    // SLIDE 15 — PEMBATAS BAGIAN 3: JWT
    // ========================================================================
    {
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'Bagian 3: JWT',
      html: `
        <div class="pdf-slide slide-divider divider-purple">
          <div class="divider-circle-big"></div>
          <div class="divider-circle-top"></div>
          <div class="divider-circle-br"></div>
          <div class="divider-dots"></div>
          <div class="divider-inner">
            <div><span class="divider-pill" style="color:#7a0c1e;border:1.5px solid #e63950;">BAGIAN 3 DARI 3 | PEMBATAS MATERI</span></div>
            <div class="divider-main-grid">
              <div style="display:flex;flex-direction:column;justify-content:space-between;gap:56px;">
                <div>
                  <h1 class="divider-h1">JWT</h1>
                  <p class="divider-lead">JSON Web Token: format token ringkas yang bisa diverifikasi tanpa bertanya ke database.</p>
                </div>
                <div style="background:#ffffff;color:#111111;border:1.5px solid #fca5a5;border-radius:16px;padding:18px 24px;box-shadow:0 10px 24px rgba(30,58,138,0.1);">
                  <div style="font-size:11px;font-weight:800;color:#c8102e;letter-spacing:0.04em;margin-bottom:4px;">PERTANYAAN KUNCI</div>
                  <div style="font-size:17px;font-weight:700;color:#111111;">Jika isi token bisa dibaca siapa saja, apa yang membuatnya <span style="color:#c8102e;">bisa dipercaya</span> ?</div>
                </div>
              </div>
              <div class="divider-right-card" style="border:1.5px solid #fca5a5;">
                <div class="divider-icon-circle" style="background:#fae8ea;border:2px solid #e63950;">${SVG.shield('#7a0c1e', 40)}</div>
                <div style="text-align:center;font-size:16.5px;font-weight:800;color:#7a0c1e;margin-bottom:16px;">Yang akan dibahas</div>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:12px;font-size:15px;color:#1c1917;">
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Struktur: header.payload.signature</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Claims standar (iss, sub, aud, exp)</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;JWT bukan enkripsi!</li>
                  <li><span style="color:#c8102e;font-weight:800;">●</span> &nbsp;Validasi JWT</li>
                </ul>
              </div>
            </div>
            <div class="divider-footer">
              <span>Sistem Terdistribusi &nbsp;|&nbsp; ITSK RS dr. Soepraoen Malang &nbsp;|&nbsp; Kelompok 6</span>
              <span style="font-weight:700;">15</span>
            </div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // SLIDE 16 — STRUKTUR JWT (+ DEMO D)
    // ========================================================================
    {
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'Struktur JWT: Tiga Bagian Dipisah Titik',
      html: contentShell({
        accent: 'purple',
        pill: 'BAGIAN 3 | JWT',
        title: 'Struktur JWT: Tiga Bagian Dipisah Titik',
        pageNum: 16,
        dotIdx: 2,
        source: 'Sumber: RFC 7519 (JSON Web Token); RFC 7515 (JWS)',
        demoBtn: practiceTrigger('jwt-structure'),
        body: `
          <div style="background:#111111;border:1.5px solid #2d2926;border-radius:16px;padding:18px 24px;color:#fff;display:flex;justify-content:space-between;align-items:center;">
            <div style="font-family:var(--font-mono);font-size:14px;line-height:1.8;">
              <div style="font-family:var(--font-sans);font-size:11px;color:#78716c;font-weight:700;letter-spacing:0.05em;">TOKEN</div>
              <div style="color:#bae6fd;">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.</div>
              <div style="color:#fca5a5;">eyJzdWIiOiJhbmRpIiwic2NvcGUiOiJpbnZvaWNlOnJlYWQiLCJleHAiOjE3OTY5MDM1NjR9.</div>
              <div style="color:#e63950;">VqUNWYRNZzUidCSSYszaVCKOAhYHn4RsgqbV_gWqRI8</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <span style="background:#e0f2fe;color:#111111;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:800;text-align:center;">HEADER</span>
              <span style="background:#fae8ea;color:#7a0c1e;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:800;text-align:center;">PAYLOAD</span>
              <span style="background:#fca5a5;color:#111111;padding:4px 14px;border-radius:999px;font-size:11px;font-weight:800;text-align:center;">SIGNATURE</span>
            </div>
          </div>
          <div class="s16-cols">
            <div class="s16-card">
              <div class="s16-head" style="background:#fae8ea;color:#111111;border-bottom:1.5px solid #fca5a5;">1. Header</div>
              <div class="s16-body">
                <div style="font-size:14.5px;color:#1c1917;">Metadata token: algoritma tanda tangan dan tipe.</div>
                <div style="background:#fdf2f3;border:1px solid #f3d1d6;border-radius:10px;padding:12px 14px;font-family:var(--font-mono);font-size:12.5px;color:#7a0c1e;">{"alg":"HS256","typ":"JWT"}</div>
              </div>
            </div>
            <div class="s16-card">
              <div class="s16-head" style="background:#f3d1d6;color:#111111;border-bottom:1.5px solid #e63950;">2. Payload</div>
              <div class="s16-body">
                <div style="font-size:14.5px;color:#1c1917;">Isi klaim (claims): siapa, untuk siapa, kapan kedaluwarsa, izin.</div>
                <div style="background:#fdf2f3;border:1px solid #f3d1d6;border-radius:10px;padding:12px 14px;font-family:var(--font-mono);font-size:12px;color:#7a0c1e;">{"sub":"andi","scope":"invoice:read","exp":...}</div>
              </div>
            </div>
            <div class="s16-card">
              <div class="s16-head" style="background:#fca5a5;color:#111111;border-bottom:1.5px solid #c8102e;">3. Signature</div>
              <div class="s16-body">
                <div style="font-size:14.5px;color:#1c1917;">Bukti keaslian dan keutuhan: HMAC/RSA dari header.payload dengan kunci server.</div>
                <div style="background:#fdf2f3;border:1px solid #f3d1d6;border-radius:10px;padding:12px 14px;font-family:var(--font-mono);font-size:12px;color:#7a0c1e;">HMAC-SHA256(header.payload, SECRET)</div>
              </div>
            </div>
          </div>
          <div style="margin-top:14px;background:#fae8ea;border:1.5px solid #e63950;border-radius:12px;padding:13px 20px;font-size:13.5px;color:#111111;">
            <strong>Rumus:</strong> <strong style="color:#7a0c1e;">token = base64url(header) + "." + base64url(payload) + "." + signature</strong> . Header dan payload hanya <strong style="color:#7a0c1e;">di-encode</strong> (Base64URL), bukan dienkripsi.
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 17 — ISI PAYLOAD: CLAIMS YANG PERLU DIKENAL (+ DEMO D)
    // ========================================================================
    {
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'Isi Payload: Claims yang Perlu Dikenal',
      html: contentShell({
        accent: 'purple',
        pill: 'BAGIAN 3 | JWT',
        title: 'Isi Payload: Claims yang Perlu Dikenal',
        subtitle: 'Claims standar membuat token bisa divalidasi secara konsisten oleh banyak layanan',
        pageNum: 17,
        dotIdx: 2,
        source: 'Sumber: RFC 7519 section 4 (registered claims)',
        body: `
          <div class="s17-top">
            <div class="pdf-code-window" style="font-size:13px;">
              <div class="pdf-code-top">
                <div class="pdf-mac-dots"><span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span></div>
                <span class="pdf-code-lang">payload (hasil decode)</span>
              </div>
<pre class="pdf-code-pre">{
  "iss": "https://auth.kampus.id",
  "sub": "andi",
  "aud": "api-kampus",
  "scope": "invoice:read",
  "iat": 1796902664,
  "exp": 1796903564
}

<span class="code-cmt">// exp - iat = 900 detik
// = access token berumur 15 menit</span></pre>
            </div>
            <div class="s17-claims-list">
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">iss</span><span style="font-size:13.5px;">Issuer: siapa yang menerbitkan token</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">sub</span><span style="font-size:13.5px;">Subject: ID pengguna (jangan taruh data sensitif)</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">aud</span><span style="font-size:13.5px;">Audience: API tujuan token</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">scope</span><span style="font-size:13.5px;">Izin yang diberikan (klaim OAuth)</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">iat / nbf</span><span style="font-size:13.5px;">Waktu diterbitkan / mulai berlaku</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">exp</span><span style="font-size:13.5px;">Waktu kedaluwarsa (wajib dicek)</span></div>
              <div class="s17-claim-row"><span class="s17-claim-pill" style="background:#fae8ea;color:#7a0c1e;border:1px solid #e63950;">jti</span><span style="font-size:13.5px;">ID unik token (untuk revoke/denylist)</span></div>
            </div>
          </div>
          <div style="margin-top:12px;background:#fae8ea;border:1.5px solid #fca5a5;border-radius:14px;padding:13px 22px;">
            <div style="font-size:14.5px;font-weight:800;color:#7a0c1e;margin-bottom:4px;">Apa kaitannya dengan API Security?</div>
            <div style="font-size:13px;color:#111111;line-height:1.5;">
              • <strong>sub</strong> dari token dipakai untuk mengecek kepemilikan objek (melawan BOLA).<br>
              • <strong>aud</strong> dan <strong>iss</strong> mencegah token milik layanan lain dipakai di API kita.<br>
              • <strong>exp</strong> pendek membatasi dampak jika token bocor.
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 18 — CARA KERJA KEAMANAN JWT (+ DEMO D)
    // ========================================================================
    {
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'Cara Kerja Keamanan JWT',
      html: contentShell({
        accent: 'purple',
        pill: 'BAGIAN 3 | JWT',
        title: 'Cara Kerja Keamanan JWT',
        subtitle: 'Siapa pun yang memegang token dapat membaca payload tanpa kunci apa pun',
        pageNum: 18,
        dotIdx: 2,
        source: 'Sumber: RFC 7519; RFC 7516 (JWE)',
        demoBtn: practiceTrigger('jwt-security'),
        body: `
          <div class="pdf-card" style="padding:20px 24px;display:flex;align-items:center;gap:18px;">
            <div style="background:#fdf2f3;border:1.5px solid #fca5a5;border-radius:12px;padding:16px 20px;flex:1;">
              <div style="font-size:12.5px;font-weight:800;color:#7a0c1e;margin-bottom:4px;">Payload di token</div>
              <div style="font-family:var(--font-mono);font-size:13px;color:#111111;">eyJzdWIiOiJhbmRpIiwic2NvcGUiOiJpbn...</div>
            </div>
            <div style="text-align:center;min-width:110px;">
              <div style="font-size:11.5px;font-weight:700;color:#111111;">Base64 decode</div>
              <div style="font-size:26px;font-weight:800;color:#c8102e;line-height:1;">━━▶</div>
              <div style="font-size:12px;font-weight:800;color:#dc2626;">tanpa kunci!</div>
            </div>
            <div style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:12px;padding:16px 20px;flex:1;">
              <div style="font-size:12.5px;font-weight:800;color:#b91c1c;margin-bottom:4px;">Hasil terbaca</div>
              <div style="font-family:var(--font-mono);font-size:12.5px;color:#111111;">{"sub":"andi",<br>&nbsp;"scope":"invoice:read",<br>&nbsp;"exp":1796903564}</div>
            </div>
          </div>
          <div class="s18-bottom">
            <div style="background:#fdf2f3;border:1.5px solid #fca5a5;border-radius:16px;padding:20px;">
              <h4 style="font-size:17px;font-weight:800;color:#7a0c1e;margin-bottom:10px;">JWS (signed)</h4>
              <p style="font-size:14px;color:#1c1917;line-height:1.5;">Integritas &amp; keaslian. Isi terbaca. Inilah JWT yang paling umum.</p>
            </div>
            <div style="background:#fae8ea;border:1.5px solid #e63950;border-radius:16px;padding:20px;">
              <h4 style="font-size:17px;font-weight:800;color:#7a0c1e;margin-bottom:10px;">JWE (encrypted)</h4>
              <p style="font-size:14px;color:#1c1917;line-height:1.5;">Kerahasiaan isi. Hanya penerima berkunci yang bisa membaca. Lebih rumit.</p>
            </div>
            <div style="background:#fef2f2;border:1.5px solid #fca5a5;border-radius:16px;padding:20px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
                <span style="width:30px;height:30px;border-radius:50%;background:#dc2626;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;">✕</span>
                <h4 style="font-size:16px;font-weight:800;color:#b91c1c;">JANGAN taruh</h4>
              </div>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#1c1917;">
                <li><span style="color:#dc2626;">●</span> &nbsp;Password / PIN</li>
                <li><span style="color:#dc2626;">●</span> &nbsp;NIK, nomor kartu</li>
                <li><span style="color:#dc2626;">●</span> &nbsp;Diagnosis / data medis</li>
                <li><span style="color:#dc2626;">●</span> &nbsp;Rahasia internal</li>
              </ul>
            </div>
            <div style="background:#dcfce7;border-radius:16px;padding:20px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
                <span style="width:30px;height:30px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;">✓</span>
                <h4 style="font-size:16px;font-weight:800;color:#15803d;">BOLEH taruh</h4>
              </div>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:#1c1917;">
                <li><span style="color:#16a34a;">●</span> &nbsp;sub (ID pengguna)</li>
                <li><span style="color:#16a34a;">●</span> &nbsp;role / scope</li>
                <li><span style="color:#16a34a;">●</span> &nbsp;iss, aud, exp, iat</li>
                <li><span style="color:#16a34a;">●</span> &nbsp;ID sesi atau jti</li>
              </ul>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 19 — VALIDASI JWT DI SERVER DAN MEMILIH ALGORITMA (+ DEMO E)
    // ========================================================================
    {
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'Validasi JWT di Server dan Memilih Algoritma',
      html: contentShell({
        accent: 'purple',
        pill: 'BAGIAN 3 | JWT',
        title: 'Validasi JWT di Server dan Memilih Algoritma',
        subtitle: 'Menerima token bukan berarti mempercayainya',
        pageNum: 19,
        dotIdx: 2,
        source: 'Sumber: RFC 7519; RFC 7518 (JWA); OWASP API2:2023',
        demoBtn: demoTrigger('jwt', 'JWT Playground + Validator', 'trigger-purple'),
        body: `
          <div class="s19-grid">
            <div class="pdf-card" style="padding:22px 26px;display:flex;flex-direction:column;justify-content:flex-start;gap:16px;">
              <h3 style="font-size:18px;font-weight:800;color:#7a0c1e;margin:0;">Checklist wajib setiap request</h3>
              <div style="display:flex;flex-direction:column;justify-content:space-between;flex:1;gap:10px;">
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">Signature</strong><div style="font-size:13px;color:#5c5650;">diverifikasi dengan algoritma yang ditetapkan SERVER (tolak alg "none")</div></div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">exp / nbf</strong><div style="font-size:13px;color:#5c5650;">belum kedaluwarsa dan sudah berlaku</div></div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">iss</strong><div style="font-size:13px;color:#5c5650;">penerbit sesuai yang dipercaya</div></div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">aud</strong><div style="font-size:13px;color:#5c5650;">token memang ditujukan untuk API ini</div></div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">scope / role</strong><div style="font-size:13px;color:#5c5650;">cukup untuk endpoint ini</div></div>
                </div>
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <span style="width:26px;height:26px;border-radius:50%;background:#f97316;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;flex-shrink:0;">✓</span>
                  <div><strong style="font-size:14.5px;">Kepemilikan objek</strong><div style="font-size:13px;color:#5c5650;">owner == sub (melawan BOLA)</div></div>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:18px;">
              <div style="background:#fdf2f3;border:1.5px solid #fca5a5;border-radius:16px;padding:24px 26px;flex:1;">
                <h3 style="font-size:18px;font-weight:800;color:#7a0c1e;margin-bottom:14px;">HS256 (simetris)</h3>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;font-size:14.5px;color:#111111;">
                  <li><span style="color:#c8102e;">●</span> &nbsp;<strong>Satu secret</strong> dipakai menandatangani dan memverifikasi</li>
                  <li><span style="color:#c8102e;">●</span> &nbsp;Sederhana, cocok satu layanan</li>
                  <li><span style="color:#c8102e;">●</span> &nbsp;Siapa pun yang tahu secret <strong style="color:#7a0c1e;">bisa membuat token</strong></li>
                </ul>
              </div>
              <div style="background:#fae8ea;border:1.5px solid #e63950;border-radius:16px;padding:24px 26px;flex:1;">
                <h3 style="font-size:18px;font-weight:800;color:#7a0c1e;margin-bottom:14px;">RS256 / ES256 (asimetris)</h3>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;font-size:14.5px;color:#111111;">
                  <li><span style="color:#c8102e;">●</span> &nbsp;<strong>Private key</strong> menandatangani, <strong>public key</strong> (JWKS) memverifikasi</li>
                  <li><span style="color:#c8102e;">●</span> &nbsp;Cocok untuk banyak service dan API Gateway</li>
                  <li><span style="color:#c8102e;">●</span> &nbsp;Kunci bisa dirotasi tanpa membagikan rahasia</li>
                </ul>
              </div>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 20 — MENYATUKAN TIGA MATERI + BENANG MERAH (+ ANIMASI 6 TAHAPAN)
    // ========================================================================
    {
      section: 'PENYATUAN',
      theme: 'synthesis',
      title: 'Menyatukan Tiga Materi + Benang Merah',
      html: contentShell({
        accent: 'teal',
        pill: 'PENYATUAN',
        title: 'Menyatukan Tiga Materi + Benang Merah',
        subtitle: 'Dari login sampai data sampai di aplikasi: setiap lapisan punya tugas sendiri',
        pageNum: 20,
        dotIdx: 0,
        source: 'Sumber: Rangkuman kelompok',
        body: `
          <div style="display:flex;flex-direction:column;gap:10px;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="display:flex;align-items:center;gap:8px;font-size:11.5px;">
                <span style="background:#7a0c1e;color:#fff;padding:3px 12px;border-radius:999px;font-weight:700;">OAuth 2.0</span>
                <span style="background:#fae8ea;color:#111111;border:1.5px solid #e63950;padding:2px 12px;border-radius:999px;font-weight:700;">JWT</span>
                <span style="background:#c8102e;color:#fff;padding:3px 12px;border-radius:999px;font-weight:700;">API Security</span>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button type="button" class="anim-btn anim-btn-primary s20-scen-btn" data-scen="normal" style="padding:3px 9px;font-size:10.5px;">✓ Normal (Aman)</button>
                <button type="button" class="anim-btn s20-scen-btn" data-scen="fail_oauth" style="padding:3px 9px;font-size:10.5px;">✕ OAuth Ditolak</button>
                <button type="button" class="anim-btn s20-scen-btn" data-scen="fail_jwt" style="padding:3px 9px;font-size:10.5px;">✕ JWT Invalid/Exp</button>
                <button type="button" class="anim-btn s20-scen-btn" data-scen="fail_scope" style="padding:3px 9px;font-size:10.5px;">✕ Scope Kurang</button>
                <button type="button" class="anim-btn s20-scen-btn" data-scen="fail_bola" style="padding:3px 9px;font-size:10.5px;">✕ BOLA (Objek Orang)</button>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;">
              <div id="s20-card-1" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#7a0c1e;padding:7px 11px;">Langkah 1</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Login &amp; izin</strong><div style="font-size:11.5px;color:#5c5650;">OAuth 2.0: Code + PKCE</div></div></div>
              <span id="s20-arr-1" class="s5-arrow">→</span>
              <div id="s20-card-2" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#f3d1d6;color:#111111;border-bottom:1px solid #e63950;padding:7px 11px;">Langkah 2</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Terima token</strong><div style="font-size:11.5px;color:#5c5650;">JWT access token (+ refresh)</div></div></div>
              <span id="s20-arr-2" class="s5-arrow">→</span>
              <div id="s20-card-3" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#c8102e;padding:7px 11px;">Langkah 3</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Kirim request</strong><div style="font-size:11.5px;color:#5c5650;">Authorization: Bearer</div></div></div>
              <span id="s20-arr-3" class="s5-arrow">→</span>
              <div id="s20-card-4" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#f3d1d6;color:#111111;border-bottom:1px solid #e63950;padding:7px 11px;">Langkah 4</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Validasi token</strong><div style="font-size:11.5px;color:#5c5650;">signature, exp, iss, aud</div></div></div>
              <span id="s20-arr-4" class="s5-arrow">→</span>
              <div id="s20-card-5" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#7a0c1e;padding:7px 11px;">Langkah 5</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Cek izin</strong><div style="font-size:11.5px;color:#5c5650;">scope / role</div></div></div>
              <span id="s20-arr-5" class="s5-arrow">→</span>
              <div id="s20-card-6" class="s20-step-card" style="flex:1;"><div class="s20-step-head" style="background:#c8102e;padding:7px 11px;">Langkah 6</div><div class="s20-step-body" style="padding:10px 11px;min-height:84px;"><strong style="font-size:14px;">Cek pemilik</strong><div style="font-size:11.5px;color:#5c5650;">owner == sub (anti-BOLA)</div></div></div>
            </div>

            <div class="anim-controls-bar" style="margin-top:0;">
              <div id="s20-caption" class="anim-caption"></div>
              <span id="s20-progress" class="anim-progress-pill">Tahap 1 dari 6</span>
              <div class="anim-controls-btns">
                <button type="button" id="s20-prev" class="anim-btn">◀ Tahap Sebelumnya</button>
                <button type="button" id="s20-next" class="anim-btn">Tahap Selanjutnya ▶</button>
                <button type="button" id="s20-stop" class="anim-btn anim-btn-stop">⏹ Stop</button>
                <button type="button" id="s20-replay" class="anim-btn anim-btn-primary">↻ Putar Ulang</button>
              </div>
            </div>

            <div style="background:linear-gradient(135deg,#d1fae5,#e6f7f5);border:1px solid #a7f3d0;border-radius:16px;padding:14px 20px;display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                <span style="width:36px;height:36px;border-radius:50%;background:#a30d24;display:flex;align-items:center;justify-content:center;">${SVG.shield('#fff', 18)}</span>
                <strong style="font-size:15px;color:#7a0c1e;">Benang merah dengan Materi Pertemuan 7: Message Queue, Pub/Sub, dan Event-Driven</strong>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
                <div style="background:#fff;border-radius:12px;padding:12px 14px;">
                  <div style="font-size:13.5px;font-weight:800;color:#7a0c1e;margin-bottom:4px;">Lindungi event</div>
                  <div style="font-size:12px;color:#2d2926;line-height:1.4;">Batasi siapa yang boleh publish atau subscribe karena event dapat membawa data sensitif.</div>
                </div>
                <div style="background:#fff;border-radius:12px;padding:12px 14px;">
                  <div style="font-size:13.5px;font-weight:800;color:#7a0c1e;margin-bottom:4px;">Periksa identitas</div>
                  <div style="font-size:12px;color:#2d2926;line-height:1.4;">Consumer memeriksa identitas/tenant dan hak akses sebelum memproses event.</div>
                </div>
                <div style="background:#fff;border-radius:12px;padding:12px 14px;">
                  <div style="font-size:13.5px;font-weight:800;color:#7a0c1e;margin-bottom:4px;">Jangan kirim token</div>
                  <div style="font-size:12px;color:#2d2926;line-height:1.4;">Jangan menaruh access token pada payload event atau log.</div>
                </div>
              </div>
            </div>
          </div>
        `
      }),
      onMount: () => {
        let scenario = 'normal';
        const normalCaps = [
          '1. OAuth 2.0: Pengguna login & menyetujui izin (Code + PKCE).',
          '2. JWT: Server menerbitkan JWT access token (+ refresh token).',
          '3. JWT: Aplikasi mengirim request API dengan Authorization: Bearer.',
          '4. JWT: Gateway/API memvalidasi signature, exp, iss, aud.',
          '5. API Security: Server memeriksa scope / role cukup untuk endpoint.',
          '6. API Security: Cek owner == sub lolos → Request berhasil diproses dengan aman (200 OK)!'
        ];
        const failInfo = {
          fail_oauth: { at: 1, msg: 'GAGAL di Tahap 1: Pengguna menolak izin OAuth (access_denied) → Token tidak diterbitkan!' },
          fail_jwt: { at: 4, msg: 'GAGAL di Tahap 4 (401 Unauthorized): Signature JWT tidak valid atau token sudah kedaluwarsa!' },
          fail_scope: { at: 5, msg: 'GAGAL di Tahap 5 (403 Forbidden): Token valid, tetapi scope/role tidak mencukupi!' },
          fail_bola: { at: 6, msg: 'GAGAL di Tahap 6 (403 Forbidden): Pengguna mencoba mengakses objek milik orang lain (Anti-BOLA)!' }
        };

        const ctrl = window.DiagramAnimator.create({
          totalSteps: 6,
          intervalMs: 1250,
          ids: { prev: 's20-prev', next: 's20-next', stop: 's20-stop', replay: 's20-replay', progress: 's20-progress' },
          onRender: (step) => {
            const fail = failInfo[scenario];
            for (let i = 1; i <= 6; i++) {
              const card = document.getElementById(`s20-card-${i}`);
              if (!card) continue;
              card.classList.remove('state-pending', 'state-done', 'state-active', 'state-bypass');
              if (fail && i === fail.at && step >= fail.at) {
                card.classList.add('state-bypass');
              } else if (fail && i > fail.at && step >= fail.at) {
                card.classList.add('state-pending');
              } else if (i < step) {
                card.classList.add('state-done');
              } else if (i === step) {
                card.classList.add('state-active');
              } else {
                card.classList.add('state-pending');
              }
            }
            for (let a = 1; a <= 5; a++) {
              const arr = document.getElementById(`s20-arr-${a}`);
              if (!arr) continue;
              arr.classList.remove('arrow-active', 'arrow-done');
              if (a === step - 1) arr.classList.add('arrow-active');
              else if (a < step) arr.classList.add('arrow-done');
            }
            const cap = document.getElementById('s20-caption');
            if (cap) {
              if (fail && step >= fail.at) {
                cap.innerHTML = `<strong style="color:#dc2626;">${fail.msg}</strong>`;
              } else if (scenario === 'normal' && step === 6) {
                cap.innerHTML = `<strong style="color:#15803d;">${normalCaps[5]}</strong>`;
              } else {
                cap.textContent = normalCaps[step - 1];
              }
            }
          }
        });

        document.querySelectorAll('.s20-scen-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            scenario = btn.dataset.scen;
            document.querySelectorAll('.s20-scen-btn').forEach(b => b.classList.toggle('anim-btn-primary', b === btn));
            ctrl.refresh();
          });
        });
      }
    },

    // ========================================================================
    // SLIDE 21 — TRADE-OFF
    // ========================================================================
    {
      section: 'TRADE-OFF',
      theme: 'intro',
      title: 'Trade-off: Manfaat, Biaya, dan Alternatif',
      html: contentShell({
        accent: 'teal',
        pill: 'TRADE-OFF',
        title: 'Trade-off: Manfaat, Biaya, dan Alternatif',
        subtitle: 'Tidak ada solusi gratis. Pilih sesuai kebutuhan sistem',
        pageNum: 21,
        dotIdx: 0,
        source: 'Sumber: Analisis kelompok berdasarkan RFC 6749/7519 dan OWASP',
        body: `
          <div class="s21-grid">
            <div class="pdf-card" style="overflow:hidden;display:flex;flex-direction:column;">
              <div style="background:linear-gradient(135deg,#c8102e,#a30d24);color:#fff;padding:14px 22px;font-size:18px;font-weight:800;">API Security</div>
              <div style="padding:20px 22px;display:flex;flex-direction:column;gap:14px;font-size:14px;color:#1c1917;">
                <div><div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:6px;">MANFAAT</div>• Mencegah kebocoran data massal<br>• Menjaga kepercayaan pengguna</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#b91c1c;margin-bottom:6px;">BIAYA &amp; KETERBATASAN</div>• Cek akses per objek menambah kode dan query<br>• Perlu tes &amp; monitoring terus-menerus</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#a30d24;margin-bottom:6px;">ALTERNATIF</div>• Policy engine terpusat (RBAC/ABAC)<br>• API Gateway + WAF</div>
              </div>
            </div>
            <div class="pdf-card" style="overflow:hidden;display:flex;flex-direction:column;">
              <div style="background:linear-gradient(135deg,#a30d24,#1b7f76);color:#fff;padding:14px 22px;font-size:18px;font-weight:800;">OAuth 2.0</div>
              <div style="padding:20px 22px;display:flex;flex-direction:column;gap:14px;font-size:14px;color:#1c1917;">
                <div><div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:6px;">MANFAAT</div>• Tanpa membagikan password<br>• Izin terbatas (scope) &amp; bisa dicabut<br>• Standar luas, SSO</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#b91c1c;margin-bottom:6px;">BIAYA &amp; KETERBATASAN</div>• Alur rumit; salah konfigurasi redirect berbahaya<br>• Perlu Authorization Server / IdP</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#a30d24;margin-bottom:6px;">ALTERNATIF</div>• Session cookie (aplikasi monolit)<br>• API key (hanya service internal)</div>
              </div>
            </div>
            <div class="pdf-card" style="overflow:hidden;display:flex;flex-direction:column;">
              <div style="background:linear-gradient(135deg,#fca5a5,#f3d1d6);color:#111111;border-bottom:1.5px solid #e63950;padding:14px 22px;font-size:18px;font-weight:800;">JWT</div>
              <div style="padding:20px 22px;display:flex;flex-direction:column;gap:14px;font-size:14px;color:#1c1917;">
                <div><div style="font-size:11.5px;font-weight:800;color:#15803d;margin-bottom:6px;">MANFAAT</div>• Stateless: API tak perlu query sesi tiap request<br>• Mudah dibawa antar-service</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#b91c1c;margin-bottom:6px;">BIAYA &amp; KETERBATASAN</div>• Sulit dicabut sebelum exp<br>• Ukuran token besar; isi terbaca<br>• Salah validasi = celah</div>
                <div><div style="font-size:11.5px;font-weight:800;color:#7a0c1e;margin-bottom:6px;">ALTERNATIF</div>• Opaque token + introspection<br>• Session server-side</div>
              </div>
            </div>
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 22 — SIMPULAN
    // ========================================================================
    {
      section: 'SIMPULAN',
      theme: 'intro',
      title: 'Tiga Hal yang Wajib Diingat',
      html: contentShell({
        accent: 'teal',
        pill: 'SIMPULAN',
        title: 'Tiga Hal yang Wajib Diingat',
        subtitle: 'Kalau hanya ingat tiga hal dari presentasi ini',
        pageNum: 22,
        dotIdx: 0,
        body: `
          <div class="s22-rows">
            <div class="s22-row">
              <div class="s22-num" style="background:linear-gradient(135deg,#c8102e,#a30d24);">1</div>
              <div style="padding:20px 26px;display:flex;align-items:center;gap:22px;">
                <span style="width:58px;height:58px;border-radius:50%;background:#fae8ea;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.lock('#c8102e', 28)}</span>
                <div>
                  <div style="font-size:21px;font-weight:800;color:#101827;margin-bottom:4px;">Login belum berarti boleh</div>
                  <div style="font-size:14.5px;color:#2d2926;"><strong style="color:#a30d24;">Autentikasi bukan otorisasi.</strong> Cek hak akses pada setiap objek (anti-BOLA, risiko nomor 1 OWASP API).</div>
                </div>
              </div>
            </div>
            <div class="s22-row">
              <div class="s22-num" style="background:linear-gradient(135deg,#a30d24,#1b7f76);">2</div>
              <div style="padding:20px 26px;display:flex;align-items:center;gap:22px;">
                <span style="width:58px;height:58px;border-radius:50%;background:#d1fae5;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.key('#a30d24', 28)}</span>
                <div>
                  <div style="font-size:21px;font-weight:800;color:#101827;margin-bottom:4px;">OAuth = izin terbatas</div>
                  <div style="font-size:14.5px;color:#2d2926;">Aplikasi mendapat <strong style="color:#a30d24;">token dengan scope &amp; expiry</strong> , bukan password. Web/mobile: <strong style="color:#a30d24;">Authorization Code + PKCE</strong> .</div>
                </div>
              </div>
            </div>
            <div class="s22-row">
              <div class="s22-num" style="background:linear-gradient(135deg,#fca5a5,#f3d1d6);color:#111111;border-right:1.5px solid #e63950;">3</div>
              <div style="padding:20px 26px;display:flex;align-items:center;gap:22px;">
                <span style="width:58px;height:58px;border-radius:50%;background:#fae8ea;border:1.5px solid #e63950;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${SVG.shield('#7a0c1e', 28)}</span>
                <div>
                  <div style="font-size:21px;font-weight:800;color:#101827;margin-bottom:4px;">JWT: tertanda, bukan terenkripsi</div>
                  <div style="font-size:14.5px;color:#2d2926;">Validasi <strong style="color:#7a0c1e;">signature, exp, iss, aud</strong> . Jangan simpan data sensitif di payload.</div>
                </div>
              </div>
            </div>
          </div>
          <div style="margin-top:16px;background:#111111;color:#ffffff;border-radius:14px;padding:15px 24px;text-align:center;font-size:15.5px;font-weight:700;">
            Urutan aman: &nbsp;Autentikasi &nbsp;›&nbsp; Token (OAuth/JWT) &nbsp;›&nbsp; Validasi &nbsp;›&nbsp; Otorisasi per objek
          </div>
        `
      })
    },

    // ========================================================================
    // SLIDE 23 — KUIS INTERAKTIF
    // ========================================================================
    {
      section: 'KUIS',
      theme: 'quiz',
      title: 'Kuis: Cek Pemahaman (5 Soal)',
      html: contentShell({
        accent: 'teal',
        pill: 'KUIS',
        title: 'Kuis: Cek Pemahaman (5 Soal)',
        subtitle: 'Pilih satu jawaban. Soal 2 dan 4 berbasis kasus',
        pageNum: 23,
        dotIdx: 0,
        demoBtn: `<div style="display:flex;align-items:center;gap:8px;"><span id="quiz-score-pill" class="badge badge-info" style="background:#111111;color:#fff;font-size:12px;">Skor: 0 / 5</span><button type="button" id="quiz-reset-inline" class="slide-demo-trigger trigger-teal">↺ Reset Kuis</button></div>`,
        body: `<div id="quiz-main-container" style="flex:1;display:flex;flex-direction:column;"></div>`
      }),
      onMount: () => {
        if (window.QuizSystem) window.QuizSystem.renderQuizSlide();
      }
    }
  ];

  window.SLIDES_DATA.push(
    expandedSlide({
      pageNum: 24,
      section: 'PEMBUKAAN',
      title: 'Tujuan Pembelajaran',
      subtitle: 'Setelah sesi ini, audiens mampu menjelaskan dan menilai alur akses API yang aman.',
      cards: [
        ['Kenali alur API', 'Jelaskan peran client, endpoint, request, response, dan server dalam komunikasi aplikasi.'],
        ['Bedakan kontrol', 'Pisahkan autentikasi untuk membuktikan identitas dari otorisasi untuk menentukan hak akses.'],
        ['Pahami token', 'Terangkan delegasi OAuth 2.0, PKCE, scope, serta validasi JWT dengan bahasa sederhana.'],
        ['Terapkan pengujian', 'Kenali risiko BOLA dan tentukan hasil yang aman untuk akses lintas pemilik.']
      ],
      callout: 'Alur pembelajaran: fondasi API → ancaman dan mitigasi → OAuth/PKCE → JWT → sintesis dan pengujian.'
    }),
    expandedSlide({
      pageNum: 25,
      section: 'DASAR API',
      title: 'Fondasi API: Request, Endpoint, dan Response',
      subtitle: 'Setiap request adalah permintaan tindakan terhadap resource yang harus dikendalikan server.',
      demoBtn: practiceTrigger('api-request'),
      cards: [
        ['Client dan server', 'Aplikasi web atau ponsel mengirim permintaan; layanan API memeriksa lalu memprosesnya.'],
        ['Endpoint dan method', 'Contoh GET /api/orders/104. Method menjelaskan aksi, sedangkan ID menunjuk objek.'],
        ['Bagian request', 'Method, path, header, token, dan body perlu divalidasi sesuai fungsi endpoint.'],
        ['Response minimum', 'Kirim hanya data yang diperlukan; status sukses tidak boleh membocorkan objek yang bukan hak peminta.']
      ],
      callout: 'HTTPS melindungi data saat transit, tetapi tidak menggantikan pemeriksaan identitas dan izin.'
    }),
    expandedSlide({
      pageNum: 26,
      section: 'DASAR API',
      title: 'Aset, Ancaman, dan Dampak',
      subtitle: 'Mulailah dari apa yang dilindungi, pihak yang dapat mengakses, dan akibat ketika kontrol gagal.',
      cards: [
        ['Aset', 'Data pribadi, pesanan, kredensial, access token, layanan, dan reputasi organisasi.'],
        ['Ancaman', 'Penyalahgunaan token, akses lintas pengguna, perubahan parameter, serta permintaan berlebihan.'],
        ['Kerentanan', 'Otorisasi hanya di browser, scope terlalu luas, secret tersimpan tidak aman, atau owner check hilang.'],
        ['Dampak', 'Kebocoran, perubahan atau penghapusan data, gangguan layanan, dan turunnya kepercayaan pengguna.']
      ],
      callout: 'Jangan percaya ID, role, atau status yang dikirim client; server harus mengambil keputusan akses.'
    }),
    expandedSlide({
      pageNum: 27,
      section: 'OAUTH 2.0',
      title: 'Scope, Consent, dan Least Privilege',
      subtitle: 'Minta izin yang diperlukan saja, jelaskan tujuannya, dan periksa kembali izin di API.',
      demoBtn: practiceTrigger('oauth-scope'),
      cards: [
        ['Scope', 'Menyatakan kategori akses, misalnya orders:read. Scope bukan izin universal untuk semua objek.'],
        ['Consent', 'Pengguna menyetujui atau menolak akses yang diminta sebelum authorization server menerbitkan code.'],
        ['Pemeriksaan API', 'API memeriksa scope yang sesuai, identitas, fungsi yang diminta, dan kepemilikan resource.'],
        ['Least privilege', 'Gunakan scope minimum dan masa berlaku yang wajar agar dampak token bocor lebih terbatas.']
      ],
      callout: 'Scope valid tidak membuktikan bahwa objek yang diminta milik pengguna tersebut.'
    }),
    expandedSlide({
      pageNum: 28,
      section: 'OAUTH 2.0',
      title: 'PKCE Melindungi Authorization Code',
      subtitle: 'Proof Key for Code Exchange mengikat penukaran code kepada client yang memulai alur.',
      demoBtn: practiceTrigger('pkce'),
      cards: [
        ['1 · Verifier', 'Client membuat verifier acak yang kuat dan menyimpannya sementara selama proses login.'],
        ['2 · Challenge', 'Client mengirim challenge hasil S256(verifier) pada permintaan otorisasi.'],
        ['3 · Authorization code', 'Setelah pengguna memberi izin, server mengirim code sekali pakai ke redirect URI terdaftar.'],
        ['4 · Pertukaran', 'Client mengirim code dan verifier; server mencocokkan challenge sebelum menerbitkan token.']
      ],
      callout: 'Verifier salah, code kedaluwarsa, atau code digunakan ulang harus berakhir tanpa token.'
    }),
    expandedSlide({
      pageNum: 31,
      section: 'JWT',
      title: 'Claims JWT yang Perlu Dikenal',
      subtitle: 'Claims menyatakan fakta tentang penerbitan token; server harus memvalidasi nilai dan konteksnya.',
      demoBtn: practiceTrigger('jwt-claims'),
      cards: [
        ['iss dan sub', 'Issuer menerbitkan token; subject menyatakan principal yang diwakili token.'],
        ['aud', 'Audience menentukan penerima token. API harus memastikan dirinya memang tujuan yang ditetapkan.'],
        ['exp, nbf, iat', 'Mengatur batas waktu berlaku, waktu token mulai sah, dan waktu token diterbitkan.'],
        ['scope dan jti', 'Scope dapat menyatakan izin terbatas; jti adalah ID token yang dapat membantu kebijakan anti-replay/revokasi.']
      ],
      callout: 'Jangan mempercayai claim sebelum signature, issuer, audience, dan batas waktunya tervalidasi.'
    }),
    expandedSlide({
      pageNum: 33,
      section: 'SIMULASI TERPADU',
      title: 'Skenario Terpadu: Dari Login ke Pesanan',
      subtitle: 'Ikuti satu alur dan periksa bagaimana setiap lapisan keamanan bekerja bersama.',
      demoBtn: practiceTrigger('end-to-end'),
      cards: [
        ['1 · Login', 'Khatarina memulai Authorization Code + PKCE dengan state dan meminta scope minimum.'],
        ['2 · Persetujuan', 'Khatarina menyetujui akses; code kembali ke redirect yang terdaftar dan verifier ditukar.'],
        ['3 · API', 'Server memvalidasi signature, issuer, audience, expiry, scope, dan izin yang relevan.'],
        ['4 · Kepemilikan', 'Khatarina meminta pesanan Arya; pemeriksaan BOLA menolak permintaan tanpa mengirim isi pesanan.']
      ],
      callout: 'Hasil yang diharapkan: pesanan milik Khatarina dapat diakses; pesanan Arya tetap terlindungi.'
    }),
    expandedSlide({
      pageNum: 29,
      section: 'OAUTH 2.0',
      title: 'Siklus Hidup dan Penyimpanan Token',
      subtitle: 'Token perlu diterbitkan, digunakan, diperbarui, disimpan, dan dicabut dengan kebijakan yang jelas.',
      demoBtn: practiceTrigger('token-lifecycle'),
      cards: [
        ['Access token', 'Berumur relatif singkat dan dikirim ke API melalui header Authorization: Bearer.'],
        ['Refresh token', 'Meminta access token baru; lindungi lebih ketat, rotasikan bila didukung, dan cabut saat risiko terdeteksi.'],
        ['Penyimpanan', 'Hindari log, URL, dan penyimpanan yang mudah dibaca skrip pihak ketiga; gunakan fasilitas platform yang aman.'],
        ['Pencabutan', 'Rancang logout, revoke, rotasi kunci, dan respons terhadap token yang dicuri sesuai risiko aplikasi.']
      ],
      callout: 'Token adalah bearer credential: siapa pun yang memilikinya mungkin dapat menggunakannya.'
    }),
    expandedSlide({
      pageNum: 30,
      section: 'OAUTH 2.0',
      title: 'Aplikasi Web dan Native',
      subtitle: 'Pilih pola OAuth sesuai kemampuan client melindungi kredensial dan mengelola redirect.',
      demoBtn: practiceTrigger('oauth-client'),
      cards: [
        ['Aplikasi native', 'Gunakan Authorization Code + PKCE dan browser sistem; jangan menanam client secret di aplikasi.'],
        ['Web server-side', 'Simpan token pada server bila sesuai arsitektur dan lindungi sesi browser dengan cookie aman.'],
        ['Redirect URI', 'Daftarkan URI yang tepat dan cocokkan secara ketat; hindari wildcard yang tidak diperlukan.'],
        ['State dan PKCE', 'Validasi state untuk mengikat respons ke sesi yang memulai alur dan gunakan PKCE pada public client.']
      ],
      callout: 'Jangan menganggap aplikasi mobile sebagai tempat penyimpanan secret yang dapat dipercaya.'
    }),
    expandedSlide({
      pageNum: 32,
      section: 'JWT',
      title: 'JWT: Decode Bukan Validasi',
      subtitle: 'Payload JWS umumnya dapat dibaca; signature memberi integritas, bukan kerahasiaan.',
      demoBtn: practiceTrigger('jwt-decode'),
      cards: [
        ['Header', 'Menyatakan metadata seperti alg dan typ; algoritma yang diizinkan ditentukan oleh konfigurasi server.'],
        ['Payload', 'Berisi claims yang dapat dibaca pemegang token. Hindari password, NIK, dan rahasia lain.'],
        ['Signature', 'Memungkinkan server memverifikasi integritas token menggunakan kunci yang tepercaya.'],
        ['JWS dan JWE', 'JWS ditandatangani; JWE dienkripsi. Pilih format sesuai kebutuhan integritas dan kerahasiaan.']
      ],
      callout: 'Hasil decode hanya inspeksi format; token tetap harus diverifikasi sebelum dipakai untuk keputusan akses.'
    }),
    {
      section: 'REFERENSI',
      theme: 'intro',
      title: 'Referensi dan Bacaan Lanjutan',
      html: contentShell({
        accent: 'teal',
        pill: 'REFERENSI',
        title: 'Referensi dan Bacaan Lanjutan',
        subtitle: '15 sumber primer dan ilmiah untuk mendalami materi presentasi.',
        pageNum: 34,
        body: `
          <div class="reference-grid">
            <a class="reference-item" href="https://owasp.org/API-Security/editions/2023/en/0x11-t10/" target="_blank" rel="noopener noreferrer"><b>01 · OWASP API Security Top 10 — 2023</b><span>OWASP Foundation · web</span></a>
            <a class="reference-item" href="https://owasp.org/www-project-api-security/" target="_blank" rel="noopener noreferrer"><b>02 · OWASP API Security Project</b><span>OWASP Foundation · web</span></a>
            <a class="reference-item" href="https://www.ics.uci.edu/~fielding/pubs/dissertation/top.htm" target="_blank" rel="noopener noreferrer"><b>03 · Architectural Styles and the Design of Network-based Software Architectures</b><span>Roy T. Fielding · disertasi · 2000</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc6749" target="_blank" rel="noopener noreferrer"><b>04 · RFC 6749: The OAuth 2.0 Authorization Framework</b><span>IETF · standar · 2012</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc6750" target="_blank" rel="noopener noreferrer"><b>05 · RFC 6750: OAuth 2.0 Bearer Token Usage</b><span>IETF · standar · 2012</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc7636" target="_blank" rel="noopener noreferrer"><b>06 · RFC 7636: Proof Key for Code Exchange (PKCE)</b><span>IETF · standar · 2015</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc8252" target="_blank" rel="noopener noreferrer"><b>07 · RFC 8252: OAuth 2.0 for Native Apps</b><span>IETF · praktik aplikasi native · 2017</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc9700" target="_blank" rel="noopener noreferrer"><b>08 · RFC 9700: OAuth 2.0 Security Best Current Practice</b><span>IETF · praktik keamanan · 2025</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc7519" target="_blank" rel="noopener noreferrer"><b>09 · RFC 7519: JSON Web Token (JWT)</b><span>IETF · standar · 2015</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc8725" target="_blank" rel="noopener noreferrer"><b>10 · RFC 8725: JSON Web Token Best Current Practices</b><span>IETF · praktik keamanan · 2020</span></a>
            <a class="reference-item" href="https://www.rfc-editor.org/rfc/rfc7515" target="_blank" rel="noopener noreferrer"><b>11 · RFC 7515: JSON Web Signature (JWS)</b><span>IETF · standar · 2015</span></a>
            <a class="reference-item" href="https://openid.net/specs/openid-connect-core-1_0.html" target="_blank" rel="noopener noreferrer"><b>12 · OpenID Connect Core 1.0</b><span>OpenID Foundation · spesifikasi</span></a>
            <a class="reference-item" href="https://csrc.nist.gov/pubs/sp/800/63/b/4/final" target="_blank" rel="noopener noreferrer"><b>13 · NIST SP 800-63B-4: Authentication and Authenticator Management</b><span>NIST · pedoman identitas digital · 2025</span></a>
            <a class="reference-item" href="https://dl.acm.org/doi/10.1145/2976749.2978385" target="_blank" rel="noopener noreferrer"><b>14 · A Comprehensive Formal Security Analysis of OAuth 2.0</b><span>Fett, Küsters &amp; Schmitz · ACM CCS · 2016</span></a>
            <a class="reference-item" href="https://www.manning.com/books/api-security-in-action" target="_blank" rel="noopener noreferrer"><b>15 · API Security in Action</b><span>Neil Madden · Manning Publications · buku · 2020</span></a>
          </div>
        `
      })
    },
    {
      section: 'PENUTUP',
      theme: 'intro',
      title: 'Terima Kasih',
      html: `
        <div class="pdf-slide slide-closing">
          <div class="pdf-left-bar bar-teal"></div>
          <div class="pdf-decor-circle-1 decor-teal"></div>
          <div class="pdf-decor-circle-2 decor-teal"></div>
          <div class="pdf-dots"></div>
          <div class="closing-content">
            <span class="pdf-pill pill-teal">PENUTUP</span>
            <h1 class="closing-title">Terima Kasih</h1>
            <p>Semoga materi ini bermanfaat untuk merancang API yang aman.</p>
            <strong>Salam dari Kelompok 6</strong>
          </div>
          ${footerHtml(35, 'teal', 0)}
        </div>
      `
    }
  );

  const slideOrder = [
    0, 1, 23, 2, 24, 25, 3, 4, 5, 6, 7, 8, 9, 10, 11, 26,
    12, 27, 30, 31, 13, 14, 15, 16, 28, 32, 17, 18, 19, 29,
    20, 21, 22, 33, 34
  ];
  const sourceSlides = window.SLIDES_DATA;
  if (sourceSlides.length !== 35 || slideOrder.length !== 35) {
    throw new Error(`Expected 35 source slides; found ${sourceSlides.length} and ${slideOrder.length}.`);
  }

  const orderedSourceSlides = slideOrder.map((sourceIndex) => {
    const slide = sourceSlides[sourceIndex];
    if (!slide) throw new Error(`Missing slide at source index ${sourceIndex}.`);
    return slide;
  });

  const mergedSlides = {
    apiSection: sectionDividerSlide({
      section: 'BAGIAN 1 • API SECURITY',
      theme: 'api',
      title: 'API SECURITY',
      partLabel: 'BAGIAN 1 DARI 3 | API SECURITY',
      subtitle: 'API menghubungkan aplikasi dan data; server harus memastikan setiap request berasal dari pengguna yang terverifikasi dan memiliki izin.',
      question: 'Jika pengguna mengganti ID pada URL, bagaimana server memastikan data tetap milik orang yang berhak?',
      points: [
        'Perbedaan autentikasi dan otorisasi',
        'Risiko OWASP API Security, terutama BOLA',
        'Pemeriksaan kepemilikan dan mitigasi'
      ],
      accent: 'blue',
      icon: SVG.lock('#7a0c1e', 40)
    }),
    jwtSection: sectionDividerSlide({
      section: 'BAGIAN 3 • JWT',
      theme: 'jwt',
      title: 'JWT',
      partLabel: 'BAGIAN 3 DARI 3 | JSON WEB TOKEN',
      subtitle: 'JWT membawa claims yang bisa diverifikasi API untuk mendukung keputusan akses.',
      question: 'Jika payload token dapat dibaca, apa yang membuat token dapat dipercaya?',
      points: [
        'Struktur header, payload, dan signature',
        'Claims identitas, tujuan, dan masa berlaku',
        'Validasi signature dan claims di server'
      ],
      accent: 'purple',
      icon: SVG.shield('#7a0c1e', 40)
    }),
    apiFoundation: expandedSlide({
      pageNum: 1,
      section: 'DASAR API',
      title: 'Fondasi API: Request, Aset, dan Ancaman',
      subtitle: 'Kenali alur request dan hal yang perlu dilindungi sebelum membahas kontrol akses API.',
      demoBtn: practiceTrigger('api-request'),
      cards: [
        ['Client, endpoint, dan method', 'Aplikasi web atau ponsel mengirim request ke layanan API. Contoh GET /api/orders/104: method menyatakan aksi dan ID menunjuk objek.'],
        ['Bagian request dan response', 'Validasi method, path, header, token, dan body sesuai endpoint. Kirim hanya data yang diperlukan; jangan membocorkan objek yang bukan hak peminta.'],
        ['Aset dan ancaman', 'Lindungi data pribadi, pesanan, token, kredensial, layanan, dan reputasi dari pencurian, akses lintas pengguna, manipulasi parameter, serta request berlebihan.'],
        ['Kelemahan, dampak, dan HTTPS', 'Otorisasi browser, scope terlalu luas, secret tidak aman, atau owner check hilang dapat menyebabkan kebocoran, perubahan/penghapusan data, dan gangguan layanan. Server memvalidasi identitas, input, dan izin. HTTPS melindungi transit, bukan otorisasi.']
      ],
      callout: 'Jangan percaya ID, role, atau status dari client; server memeriksa hak akses setiap objek.'
    }),
    bolaSequence: expandedSlide({
      pageNum: 1,
      section: 'API SECURITY • BOLA',
      title: 'BOLA: Contoh dan Urutan Serangan',
      subtitle: 'Token yang valid membuktikan identitas, bukan hak untuk mengakses setiap objek.',
      demoBtn: demoTrigger('bola', 'Coba Simulasi BOLA', 'trigger-orange'),
      cards: [
        ['Celah dan contoh', 'BOLA terjadi saat API menerima ID dari client tanpa mengecek pemiliknya. Contoh: /invoices/101 diganti /invoices/102; pola sama dapat membuka rekam medis /patients/501–502 atau pesanan marketplace orang lain.'],
        ['Urutan serangan', '1) Andi login dan menerima JWT. 2) Ia meminta invoice 101 miliknya. 3) Ia mengganti ID ke 102. 4) Server mencari hanya berdasarkan ID, tanpa owner check. 5) Database mengembalikan invoice Sari dan API merespons 200.'],
        ['Kontrol yang hilang', 'Token Andi tetap valid, tetapi server tidak membandingkan pemilik invoice dengan identitas dari token. Server seharusnya memastikan ownerId == req.user.sub sebelum mengirim data.'],
        ['Dampak dan deteksi', 'Data dapat dibaca, diubah, atau dihapus; privasi, reputasi, dan kepatuhan ikut terdampak. Pantau satu akun yang mencoba banyak ID berbeda dalam waktu singkat.']
      ],
      callout: 'Mengganti ID objek tidak boleh membuka data pengguna lain.'
    }),
    bolaMitigation: expandedSlide({
      pageNum: 1,
      section: 'API SECURITY • MITIGASI',
      title: 'Mitigasi BOLA dan Respons Enumerasi',
      subtitle: 'Cek kepemilikan di setiap operasi dan tangani pola akses yang mencurigakan.',
      demoBtn: practiceTrigger('api-enumeration'),
      cards: [
        ['Cek di server', 'Ambil identitas dari token, lalu query objek sekaligus dengan ID dan ownerId: req.user.sub. Jika tidak cocok, tolak (mis. 403/404). Jangan hanya memeriksa “sudah login”.'],
        ['Enam kontrol', 'Periksa pemilik; gunakan identitas token; gunakan ID acak hanya sebagai pertahanan tambahan; uji lintas akun; batasi hak; dan catat aktivitas akses.'],
        ['Risiko enumerasi', 'Skrip dapat meminta ID 1–5000 dengan satu token sah. Tanpa owner check, tagihan dan data pribadi banyak pengguna dapat bocor.'],
        ['Deteksi dan tanggap', 'Pantau satu akun yang mengakses banyak ID, lonjakan 403/404, rate limit, dan anomali trafik. Patch owner check, cabut token, batasi request, audit data yang terakses, dan beri notifikasi bila perlu.']
      ],
      callout: 'Uji token Andi ke invoice Sari: respons harus ditolak dan isi data tidak boleh ikut terkirim.'
    }),
    oauthFlow: expandedSlide({
      pageNum: 1,
      section: 'OAUTH 2.0',
      title: 'Scope, Authorization Code, dan PKCE',
      subtitle: 'Ikuti permintaan izin sampai token digunakan oleh aplikasi dan diperiksa oleh API.',
      demoBtn: demoTrigger('oauth', 'Mulai Simulasi PKCE', 'trigger-blue'),
      cards: [
        ['Scope dan consent', 'Minta izin minimum, misalnya orders:read. Pengguna menyetujui atau menolak; scope membatasi jenis operasi, bukan kepemilikan objek.'],
        ['Minta izin (1–4)', 'Aplikasi mengirim /authorize dengan code_challenge dan scope. Authorization Server menampilkan login/consent; pengguna masuk dan menyetujui; server mengirim authorization code sekali pakai ke redirect terdaftar.'],
        ['Tukar code (5–6)', 'Client membuat verifier acak dan mengirim S256(verifier) sebagai challenge. Client menukar code dengan verifier; server mencocokkan keduanya sebelum menerbitkan access token (dan refresh token bila digunakan). Code salah, kedaluwarsa, atau dipakai ulang ditolak.'],
        ['Pakai token (7–8)', 'Client mengirim access token ke Resource API. API memvalidasi token, scope, identitas, serta kepemilikan objek sebelum memberi respons. Scope yang cocok tetap tidak mengizinkan akses ke objek milik orang lain.']
      ],
      callout: 'PKCE mengikat pertukaran code kepada client yang memulai alur; verifier yang tidak cocok berarti token tidak diterbitkan.'
    }),
    oauthTokens: expandedSlide({
      pageNum: 1,
      section: 'OAUTH 2.0',
      title: 'Token OAuth: Siklus Hidup dan Jenis Client',
      subtitle: 'Simpan token dengan aman dan sesuaikan perlindungan dengan jenis aplikasi.',
      demoBtn: practiceTrigger('token-lifecycle'),
      cards: [
        ['Access token', 'Berumur relatif singkat, membawa scope terbatas, dan dikirim melalui Authorization: Bearer—bukan URL.'],
        ['Refresh dan revoke', 'Refresh token meminta access token baru; lindungi lebih ketat, rotasi bila didukung, dan cabut saat risiko terdeteksi. Rancang logout, rotasi kunci, dan respons token tercuri.'],
        ['Penyimpanan', 'Hindari log, URL, dan tempat yang mudah dibaca skrip pihak ketiga. Gunakan penyimpanan platform yang aman; token bearer dapat digunakan siapa pun yang memilikinya.'],
        ['Web dan native', 'Native memakai browser sistem dan PKCE—jangan tanam client secret. Web server-side dapat menyimpan token di server dan melindungi sesi dengan cookie aman. Cocokkan redirect URI secara ketat, validasi state, dan hindari wildcard yang tidak perlu.']
      ],
      callout: 'Jangan anggap aplikasi mobile sebagai tempat penyimpanan secret yang tepercaya.'
    }),
    jwtClaims: expandedSlide({
      pageNum: 1,
      section: 'JWT',
      title: 'Payload dan Claims JWT',
      subtitle: 'Gunakan claims yang sudah tervalidasi untuk menentukan identitas, tujuan token, dan izin akses.',
      demoBtn: practiceTrigger('jwt-claims'),
      cards: [
        ['Identitas dan tujuan', 'iss menyatakan penerbit, sub identitas subject, dan aud API tujuan. Cocokkan nilainya dengan konfigurasi tepercaya.'],
        ['Waktu dan ID', 'iat/nbf menunjukkan waktu penerbitan atau mulai berlaku, exp batas berlaku, dan jti ID unik untuk kebijakan pencabutan.'],
        ['Scope dan izin', 'Gunakan scope untuk membatasi operasi, tetapi tetap periksa role, aksi, dan kepemilikan objek di server.'],
        ['Kaitan dengan akses', 'Gunakan claims hanya setelah signature tervalidasi. Payload dapat dibaca; jangan simpan password atau data sensitif.']
      ],
      callout: 'Jangan mempercayai claims sebelum signature, issuer, audience, dan batas waktunya tervalidasi.'
    }),
    integratedTradeoff: expandedSlide({
      pageNum: 1,
      section: 'SINTESIS',
      title: 'Skenario Terpadu dan Trade-off',
      subtitle: 'Rangkai alur login hingga akses objek, lalu timbang manfaat dan biaya tiap kontrol.',
      demoBtn: practiceTrigger('end-to-end'),
      cards: [
        ['1–2 · Login dan izin', 'Khatarina login dengan Authorization Code + PKCE dan scope minimum. Code hanya ditukar jika verifier cocok.'],
        ['3–4 · API dan objek', 'API memvalidasi token dan scope. Akses ke pesanan milik Khatarina diizinkan; pesanan Arya ditolak tanpa membocorkan data.'],
        ['API Security dan OAuth', 'API memeriksa hak akses; OAuth mengatur delegasi izin. Keduanya perlu konfigurasi dan pengujian yang tepat.'],
        ['JWT dan trade-off', 'JWT praktis lintas layanan, tetapi payload dapat dibaca dan pencabutan lebih sulit. Validasi token tetap wajib.']
      ],
      callout: 'Urutan aman: autentikasi → token → validasi → otorisasi per objek.'
    })
  };

  const finalSlideOrder = [
    0, 1, 'apiSection', 'apiFoundation', 6, 7, 'bolaSequence', 'bolaMitigation',
    12, 13, 14, 'oauthFlow', 'oauthTokens', 20, 'jwtSection', 22, 'jwtClaims',
    25, 26, 27, 28, 'integratedTradeoff', 31, 32, 33, 34
  ];
  if (finalSlideOrder.length !== 26) {
    throw new Error(`Expected 26 final slides; found ${finalSlideOrder.length}.`);
  }

  window.SLIDES_DATA = finalSlideOrder.map((slideRef, index) => {
    const slide = typeof slideRef === 'number'
      ? orderedSourceSlides[slideRef]
      : mergedSlides[slideRef];
    if (!slide) throw new Error(`Missing final slide at index ${index}.`);
    const pageNumber = index + 1;
    slide.html = slide.html
      .replace(/(<span class="pdf-page-num"[^>]*>).*?(<\/span>)/, `$1${pageNumber}$2`)
      .replace(
        /(<div class="divider-footer">[\s\S]*?<span style="font-weight:700;">)\d+(<\/span>)/,
        `$1${pageNumber}$2`
      );
    return slide;
  });
})();
