// Contextual, offline practice simulations for selected presentation slides.

window.PracticeDemo = (function () {
  const simulations = {
    'api-request': {
      title: 'API Request dan Response',
      prompt: 'Pilih request untuk melihat bagaimana server menangani autentikasi dan validasi input.',
      choices: [
        {
          label: 'GET pesanan sendiri + token valid',
          request: 'GET /api/orders/104\nAuthorization: Bearer token(sub=khatarina)',
          status: '200 OK',
          response: '{ "id": 104, "owner": "khatarina", "item": "Buku" }',
          lesson: 'Server memvalidasi token dan izin sebelum mengirim data minimum yang diperlukan.'
        },
        {
          label: 'GET profil tanpa token',
          request: 'GET /api/profile\nAuthorization: (tidak ada)',
          status: '401 Unauthorized',
          response: '{ "error": "authentication_required" }',
          lesson: 'Identitas belum terbukti. Tolak request sebelum memeriksa hak akses.'
        },
        {
          label: 'POST pesanan dengan jumlah tidak valid',
          request: 'POST /api/orders\n{ "quantity": -5 }',
          status: '400 Bad Request',
          response: '{ "error": "quantity_must_be_positive" }',
          lesson: 'Autentikasi yang benar tidak menggantikan validasi input di server.'
        }
      ]
    },
    'api-enumeration': {
      title: 'Simulasi Enumerasi ID',
      prompt: 'Bandingkan respons API ketika satu akun meminta beberapa ID pesanan.',
      choices: [
        {
          label: 'Owner check mati',
          request: 'Khatarina meminta /api/orders/101–105 dengan satu token',
          status: 'RISIKO TERDETEKSI',
          response: '200 untuk pesanan milik Khatarina maupun pengguna lain',
          lesson: 'Pemindaian ID dapat membuka data lintas pengguna. Catat anomali dan perbaiki otorisasi objek.'
        },
        {
          label: 'Owner check aktif',
          request: 'Setiap query dibatasi: owner_id = token.sub',
          status: '403 / 404',
          response: 'Pesanan pengguna lain tidak dikirim dalam response',
          lesson: 'Cek kepemilikan pada setiap operasi baca, ubah, dan hapus.'
        },
        {
          label: 'Rate limit terlampaui',
          request: 'Satu akun mengirim terlalu banyak request dalam waktu singkat',
          status: '429 Too Many Requests',
          response: '{ "error": "rate_limit_exceeded" }',
          lesson: 'Rate limit membantu mengurangi enumerasi, tetapi tetap bukan pengganti owner check.'
        }
      ]
    },
    'oauth-roles': {
      title: 'Simulasi Peran OAuth 2.0',
      prompt: 'Coba skenario berikut dan lihat tugas tiap pihak dalam pemberian akses.',
      choices: [
        {
          label: 'Pengguna setuju memberi izin',
          request: 'Client → Authorization Server: minta orders:read',
          status: 'CONSENT DIBERIKAN',
          response: 'Authorization Server → Client: authorization code\nClient → Resource Server: access token',
          lesson: 'Resource Owner memberi persetujuan, Authorization Server menerbitkan token, dan Resource Server melindungi API.'
        },
        {
          label: 'Client meminta password pengguna',
          request: 'Client meminta password Google untuk mengakses data',
          status: 'DITOLAK',
          response: 'Jangan bagikan password kepada aplikasi client',
          lesson: 'OAuth memakai delegasi izin. Client mendapat token terbatas, bukan password pengguna.'
        },
        {
          label: 'API memeriksa token',
          request: 'Resource Server menerima Authorization: Bearer <access_token>',
          status: 'TOKEN DIPERIKSA',
          response: 'Validasi penerbit, masa berlaku, scope, lalu izin atas resource',
          lesson: 'Token valid saja belum membuktikan bahwa pengguna berhak atas setiap objek.'
        }
      ]
    },
    'oauth-scope': {
      title: 'Uji Scope dan Least Privilege',
      prompt: 'Pilih client dan endpoint untuk melihat scope yang diperlukan.',
      choices: [
        {
          label: 'orders:read → GET /api/orders',
          request: 'Token scope: orders:read\nGET /api/orders',
          status: '200 OK',
          response: 'Akses baca diberikan setelah pemeriksaan owner',
          lesson: 'Scope membatasi jenis operasi; API tetap memeriksa objek yang diminta.'
        },
        {
          label: 'orders:read → POST /api/orders',
          request: 'Token scope: orders:read\nPOST /api/orders',
          status: '403 Forbidden',
          response: '{ "error": "insufficient_scope", "required": "orders:write" }',
          lesson: 'Izin baca tidak otomatis mengizinkan perubahan data.'
        },
        {
          label: 'orders:read → pesanan milik orang lain',
          request: 'Token scope: orders:read\nGET /api/orders/ARYA-204',
          status: '403 / 404',
          response: 'Scope cocok, tetapi pemeriksaan owner menolak objek tersebut',
          lesson: 'Scope bukan izin universal untuk membuka semua resource.'
        }
      ]
    },
    pkce: {
      title: 'Simulasi PKCE',
      prompt: 'Authorization code hanya dapat ditukar oleh client yang memiliki verifier yang benar.',
      choices: [
        {
          label: 'Verifier cocok dengan challenge',
          request: 'challenge = S256(verifier)\nPOST /token: code + verifier',
          status: '200 OK',
          response: '{ "access_token": "issued-for-this-client" }',
          lesson: 'Authorization Server mencocokkan verifier sebelum menerbitkan token.'
        },
        {
          label: 'Penyerang memakai code curian',
          request: 'POST /token: code curian + verifier yang salah',
          status: '400 invalid_grant',
          response: 'Token tidak diterbitkan',
          lesson: 'Code yang tertangkap tidak cukup tanpa verifier dari alur client yang memulai login.'
        },
        {
          label: 'Code dipakai ulang',
          request: 'POST /token: authorization code yang sudah ditukar',
          status: '400 invalid_grant',
          response: 'Code sekali pakai ditolak',
          lesson: 'Authorization code harus berumur pendek, terikat redirect, dan hanya dapat ditukar sekali.'
        }
      ]
    },
    'token-lifecycle': {
      title: 'Siklus Hidup Access dan Refresh Token',
      prompt: 'Jalankan request pada tiap kondisi token untuk melihat keputusan API.',
      choices: [
        {
          label: 'Access token masih berlaku',
          request: 'GET /api/profile\naccess token: aktif',
          status: '200 OK',
          response: 'Data profil dikirim setelah scope dan izin diperiksa',
          lesson: 'Access token dipakai untuk request API dan sebaiknya berumur terbatas.'
        },
        {
          label: 'Access token kedaluwarsa, refresh valid',
          request: 'POST /token\nrefresh token: valid dan belum dicabut',
          status: 'TOKEN DIPERBARUI',
          response: 'Access token baru diterbitkan; refresh token dapat dirotasi',
          lesson: 'Refresh hanya dilakukan melalui Authorization Server dan token disimpan dengan aman.'
        },
        {
          label: 'Refresh token dicabut',
          request: 'POST /token\nrefresh token: revoked',
          status: '401 Unauthorized',
          response: 'Pengguna perlu autentikasi ulang',
          lesson: 'Pencabutan harus menghentikan penerbitan token baru dari refresh token tersebut.'
        }
      ]
    },
    'oauth-security': {
      title: 'Simulasi Alur OAuth yang Aman',
      prompt: 'Uji persetujuan, PKCE, scope, dan siklus token dalam satu alur.',
      choices: [
        {
          label: 'Scope minimum + consent',
          request: 'Authorization request: scope=orders:read\nPengguna menyetujui akses',
          status: 'CODE DITERBITKAN',
          response: 'Authorization Server mengirim code ke redirect URI terdaftar',
          lesson: 'Minta izin minimum dan lanjutkan hanya setelah persetujuan pengguna.'
        },
        {
          label: 'PKCE verifier cocok',
          request: 'challenge = S256(verifier)\nPOST /token: code + verifier',
          status: '200 OK',
          response: '{ "access_token": "issued-for-this-client" }',
          lesson: 'Verifier mengikat penukaran authorization code kepada client yang memulai alur.'
        },
        {
          label: 'Scope tidak cukup',
          request: 'Token scope: orders:read\nPOST /api/orders',
          status: '403 Forbidden',
          response: '{ "error": "insufficient_scope" }',
          lesson: 'Token valid tidak boleh menjalankan operasi di luar scope yang diberikan.'
        },
        {
          label: 'Refresh token dicabut',
          request: 'POST /token\nrefresh token: revoked',
          status: '401 Unauthorized',
          response: 'Token baru tidak diterbitkan; pengguna perlu login ulang',
          lesson: 'Simpan refresh token dengan aman, rotasikan bila tersedia, dan hormati pencabutan.'
        }
      ]
    },
    'oauth-client': {
      title: 'Pilih Pola Client OAuth',
      prompt: 'Pilih rancangan client untuk melihat praktik yang aman.',
      choices: [
        {
          label: 'Aplikasi native + PKCE',
          request: 'Mobile app → browser sistem → Authorization Code + PKCE',
          status: 'DISARANKAN',
          response: 'Public client tanpa client secret tertanam',
          lesson: 'Secret di aplikasi native dapat diekstrak. Gunakan browser sistem dan PKCE.'
        },
        {
          label: 'Secret ditanam di aplikasi mobile',
          request: 'APK berisi client_secret permanen',
          status: 'TIDAK AMAN',
          response: 'Secret dapat ditemukan dari paket aplikasi',
          lesson: 'Aplikasi yang didistribusikan ke pengguna tidak dapat menjaga shared secret.'
        },
        {
          label: 'Web server-side / BFF',
          request: 'Browser → server aplikasi → Authorization Server / API',
          status: 'SESUAI',
          response: 'Token disimpan di server; sesi browser memakai cookie Secure, HttpOnly, SameSite',
          lesson: 'Server dapat menjaga kredensial rahasia. Tetap lindungi sesi dan validasi redirect.'
        }
      ]
    },
    'jwt-structure': {
      title: 'Bedah Struktur JWT',
      prompt: 'Pilih tindakan untuk melihat perbedaan decode dan pemeriksaan signature.',
      choices: [
        {
          label: 'Decode header dan payload',
          request: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJraGF0YXJpbmEifQ.signature',
          status: 'PAYLOAD TERBACA',
          response: 'Header: { "alg": "HS256" }\nPayload: { "sub": "khatarina" }',
          lesson: 'Bagian JWT dipisah titik dan Base64URL hanya encoding, bukan enkripsi.'
        },
        {
          label: 'Ubah payload tanpa tanda tangan ulang',
          request: 'sub: khatarina → sub: admin\nsignature: tetap',
          status: 'SIGNATURE TIDAK VALID',
          response: 'Server menolak token yang payload-nya berubah',
          lesson: 'Signature memberi integritas; perubahan pada header/payload harus terdeteksi.'
        },
        {
          label: 'Taruh password di payload',
          request: '{ "sub": "khatarina", "password": "rahasia" }',
          status: 'JANGAN DILAKUKAN',
          response: 'Pemegang token dapat membaca payload yang di-encode',
          lesson: 'Jangan simpan password, NIK, atau rahasia di payload JWT biasa.'
        }
      ]
    },
    'jwt-claims': {
      title: 'Uji Claims JWT',
      prompt: 'Pilih claims untuk melihat apakah token layak diterima oleh API.',
      choices: [
        {
          label: 'iss dan aud sesuai, exp belum lewat',
          request: 'iss = auth.kampus.id\naud = orders-api\nexp = masih berlaku',
          status: 'CLAIMS SESUAI',
          response: 'Lanjutkan pemeriksaan scope dan otorisasi resource',
          lesson: 'Validasi issuer, audience, dan waktu berlaku sebelum memakai claims.'
        },
        {
          label: 'aud ditujukan ke API lain',
          request: 'aud = billing-api\nAPI saat ini = orders-api',
          status: '401 Unauthorized',
          response: '{ "error": "invalid_audience" }',
          lesson: 'Token hanya boleh diterima oleh audience yang ditetapkan untuk API tersebut.'
        },
        {
          label: 'exp sudah lewat',
          request: 'exp = waktu lampau',
          status: '401 Unauthorized',
          response: '{ "error": "token_expired" }',
          lesson: 'Tolak token yang sudah kedaluwarsa meskipun signature-nya valid.'
        }
      ]
    },
    'jwt-decode': {
      title: 'Decode Bukan Validasi',
      prompt: 'Bandingkan inspeksi payload dengan keputusan verifikasi server.',
      choices: [
        {
          label: 'Decode payload',
          request: 'Base64URL decode bagian kedua JWT',
          status: 'HANYA DIBACA',
          response: '{ "sub": "khatarina", "role": "admin" }',
          lesson: 'Decode tidak memastikan token asli, belum diubah, atau memang ditujukan ke API ini.'
        },
        {
          label: 'Payload diubah, signature tetap',
          request: 'Payload asli → role=admin\nSignature: tidak dibuat ulang',
          status: 'VERIFIKASI GAGAL',
          response: '401 Unauthorized — signature tidak cocok',
          lesson: 'Server harus memverifikasi signature sebelum mempercayai claims.'
        },
        {
          label: 'Simpan data rahasia pada JWS',
          request: 'Payload JWS: { "medical_record": "..." }',
          status: 'DATA TERPAPAR',
          response: 'Pemegang token dapat membaca payload',
          lesson: 'JWS ditandatangani, bukan dienkripsi. Gunakan JWE bila memang memerlukan enkripsi.'
        }
      ]
    },
    'jwt-review': {
      title: 'Uji Claims dan Validasi JWT',
      prompt: 'Lihat mengapa payload yang terbaca belum cukup untuk mempercayai JWT.',
      choices: [
        {
          label: 'Decode payload',
          request: 'Base64URL decode bagian kedua JWT',
          status: 'HANYA DIBACA',
          response: '{ "sub": "khatarina", "aud": "orders-api" }',
          lesson: 'Decode hanya membaca claims; signature belum diverifikasi.'
        },
        {
          label: 'Signature dan claims sesuai',
          request: 'signature valid\niss=auth.kampus.id\naud=orders-api\nexp=masih berlaku',
          status: 'TOKEN VALID',
          response: 'Lanjutkan pemeriksaan scope dan otorisasi objek',
          lesson: 'Validasi signature, issuer, audience, dan waktu token sebelum menggunakannya.'
        },
        {
          label: 'Audience salah atau token kedaluwarsa',
          request: 'aud=billing-api atau exp=waktu lampau',
          status: '401 Unauthorized',
          response: '{ "error": "invalid_token" }',
          lesson: 'Tolak token yang ditujukan untuk API lain atau sudah melewati batas berlaku.'
        },
        {
          label: 'Simpan rahasia di payload JWS',
          request: '{ "password": "...", "medical_record": "..." }',
          status: 'DATA DAPAT DIBACA',
          response: 'JWS ditandatangani, bukan dienkripsi',
          lesson: 'Jangan taruh rahasia di JWS; gunakan enkripsi hanya jika kebutuhan kerahasiaan memang ada.'
        }
      ]
    },
    'jwt-security': {
      title: 'Uji Keamanan JWT di Server',
      prompt: 'Coba kondisi token dan periksa apakah server harus menerima atau menolaknya.',
      choices: [
        {
          label: 'alg = none',
          request: 'Header JWT: { "alg": "none" }',
          status: 'DITOLAK',
          response: '401 Unauthorized — algoritma tidak diizinkan',
          lesson: 'Server menetapkan daftar algoritma tepercaya sendiri; jangan mengikuti alg dari token tanpa batas.'
        },
        {
          label: 'Signature tidak cocok',
          request: 'Payload diubah tanpa signing key yang tepercaya',
          status: 'DITOLAK',
          response: '401 Unauthorized — invalid_signature',
          lesson: 'Verifikasi signature menggunakan kunci dan algoritma yang sudah dikonfigurasi.'
        },
        {
          label: 'Signature dan claims valid',
          request: 'Signature valid; iss/aud cocok; exp belum lewat',
          status: 'LOLOS VALIDASI TOKEN',
          response: 'Lanjutkan pemeriksaan scope, role, dan owner objek',
          lesson: 'JWT valid membuktikan token dapat dipercaya, tetapi bukan izin universal ke semua data.'
        }
      ]
    },
    'end-to-end': {
      title: 'Simulasi Terpadu: Login sampai Data API',
      prompt: 'Pilih skenario request untuk melihat hasil dari seluruh lapisan keamanan.',
      choices: [
        {
          label: 'Token valid, scope cocok, pesanan sendiri',
          request: 'PKCE berhasil → JWT valid → orders:read → GET pesanan Khatarina',
          status: '200 OK',
          response: 'Data pesanan Khatarina dikirim',
          lesson: 'Autentikasi, validasi token, scope, dan pemeriksaan owner semuanya lolos.'
        },
        {
          label: 'Token valid, tetapi pesanan milik Arya',
          request: 'JWT valid → orders:read → GET pesanan Arya',
          status: '403 / 404',
          response: 'Isi pesanan tidak dikirim',
          lesson: 'Pemeriksaan BOLA tetap diperlukan walaupun token dan scope valid.'
        },
        {
          label: 'Access token kedaluwarsa',
          request: 'GET /api/orders\nexp: sudah lewat',
          status: '401 Unauthorized',
          response: 'Request ditolak; client dapat memperbarui token melalui alur yang sah',
          lesson: 'API memvalidasi waktu token sebelum menjalankan operasi resource.'
        }
      ]
    }
  };

  function getTemplate(key) {
    const simulation = simulations[key];
    if (!simulation) throw new Error(`Unknown practice simulation: ${key}`);
    return `
      <div class="practice-demo" data-practice-key="${key}">
        <p class="practice-prompt">${simulation.prompt}</p>
        <div class="practice-demo-choices">
          ${simulation.choices.map((choice, index) => `
            <button type="button" class="demo-btn practice-choice" data-choice="${index}" aria-pressed="false">${choice.label}</button>
          `).join('')}
        </div>
        <div class="practice-output-grid">
          <div class="practice-output-column">
            <div class="practice-output-label">CONTOH REQUEST</div>
            <pre id="practice-request" class="practice-output">Pilih salah satu skenario.</pre>
          </div>
          <div class="practice-output-column">
            <div class="practice-output-label">HASIL SIMULASI</div>
            <div id="practice-result" class="practice-output practice-result">Belum ada request yang diuji.</div>
          </div>
        </div>
        <div class="practice-footer">
          <p id="practice-lesson" class="practice-lesson">Pilih skenario untuk menjalankan simulasi lokal.</p>
          <button type="button" class="demo-btn" id="practice-reset">Reset</button>
        </div>
      </div>
    `;
  }

  function getTitle(key) {
    const simulation = simulations[key];
    if (!simulation) throw new Error(`Unknown practice simulation: ${key}`);
    return simulation.title;
  }

  function init(key) {
    const simulation = simulations[key];
    const root = document.querySelector('.practice-demo');
    if (!simulation || !root) throw new Error(`Could not initialize practice simulation: ${key}`);

    const request = root.querySelector('#practice-request');
    const result = root.querySelector('#practice-result');
    const lesson = root.querySelector('#practice-lesson');
    const choiceButtons = root.querySelectorAll('.practice-choice');

    choiceButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const choice = simulation.choices[Number(button.dataset.choice)];
        if (!choice) throw new Error(`Invalid choice in practice simulation: ${key}`);
        choiceButtons.forEach((choiceButton) => {
          choiceButton.setAttribute('aria-pressed', String(choiceButton === button));
        });
        request.textContent = choice.request;
        result.textContent = `${choice.status}\n${choice.response}`;
        lesson.textContent = choice.lesson;
      });
    });

    root.querySelector('#practice-reset')?.addEventListener('click', () => {
      choiceButtons.forEach((button) => button.setAttribute('aria-pressed', 'false'));
      request.textContent = 'Pilih salah satu skenario.';
      result.textContent = 'Belum ada request yang diuji.';
      lesson.textContent = 'Pilih skenario untuk menjalankan simulasi lokal.';
    });
  }

  return { getTemplate, getTitle, init };
})();
