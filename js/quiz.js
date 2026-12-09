// ==========================================================================
// INTERACTIVE QUIZ SYSTEM (MATCHING PDF PAGES 27-28)
// ==========================================================================

window.QuizSystem = (function () {
  const questions = [
    {
      id: 1,
      slideIndex: 30, // Slide 31 (Kuis)
      topic: "Soal 1 · Konsep",
      question: "Apa beda authentication dan authorization? Beri satu contoh pada API pesanan.",
      options: [
        { key: "A", text: "AuthN menentukan hak akses pesanan; AuthZ membuktikan identitas login." },
        { key: "B", text: "AuthN membuktikan identitas (login/token valid); AuthZ menentukan hak (boleh melihat pesanan itu?). Contoh: Khatarina login (AuthN) tetapi hanya boleh membuka pesanannya (AuthZ)." },
        { key: "C", text: "AuthN dan AuthZ sama-sama dilakukan hanya saat user pertama kali mendaftar." },
        { key: "D", text: "AuthN hanya mengecek role admin; AuthZ hanya mengecek password." }
      ],
      correct: "B",
      explanation: "Kunci Jawaban 1 (PDF): AuthN membuktikan identitas (login/token valid); AuthZ menentukan hak (boleh melihat pesanan itu?). Contoh: Khatarina login (AuthN) tetapi hanya boleh membuka pesanannya (AuthZ).",
      wrongReasons: {
        A: "Terbalik: membuktikan identitas adalah Authentication, menentukan hak adalah Authorization.",
        C: "Authentication dan Authorization harus dilakukan pada sesi/request API, bukan hanya saat pendaftaran.",
        D: "Password adalah bagian dari Authentication, sedangkan role/kepemilikan adalah bagian dari Authorization."
      }
    },
    {
      id: 2,
      slideIndex: 30,
      topic: "Soal 2 · Kasus",
      question: "Khatarina (token valid) mengubah /orders/101 menjadi /orders/102 dan menerima data Arya dengan 200 OK. Sebutkan nama celah, penyebab, dan perbaikan di kode.",
      options: [
        { key: "A", text: "SSRF; penyebab: tidak ada rate limit; perbaikan: tambah CAPTCHA." },
        { key: "B", text: "BOLA (Broken Object Level Authorization); penyebab: API hanya memeriksa token, tidak memeriksa pemilik objek; perbaikan: query dengan id DAN user_id dari token (sub), balas 404/403, tambah test dan alert." },
        { key: "C", text: "XSS; penyebab: token disimpan di cookie; perbaikan: pindahkan ke localStorage." },
        { key: "D", text: "CSRF; penyebab: tidak ada state parameter; perbaikan: gunakan PKCE." }
      ],
      correct: "B",
      explanation: "Kunci Jawaban 2 (PDF): BOLA (Broken Object Level Authorization). Penyebab: API hanya memeriksa token, tidak memeriksa pemilik objek. Perbaikan: query dengan id DAN user_id dari token (sub), balas 404/403, tambah test dan alert.",
      wrongReasons: {
        A: "Bukan SSRF; celah ini terkait akses objek milik pengguna lain lewat penggantian ID.",
        C: "Bukan XSS; masalahnya ada pada validasi kepemilikan objek di backend.",
        D: "Bukan CSRF; ini adalah akses langsung ke endpoint objek dengan ID milik orang lain."
      }
    },
    {
      id: 3,
      slideIndex: 30,
      topic: "Soal 3 · Konsep",
      question: "Apa fungsi PKCE dan mengapa penting untuk aplikasi mobile?",
      options: [
        { key: "A", text: "Mengenkripsi payload JWT agar tidak bisa di-decode." },
        { key: "B", text: "Menggantikan HTTPS pada komunikasi mobile ke server." },
        { key: "C", text: "PKCE mengikat authorization code ke client yang memulai alur lewat code_challenge/code_verifier. Jika code dicegat, penyerang tidak bisa menukarnya. Penting karena aplikasi mobile tidak bisa menyimpan client secret." },
        { key: "D", text: "Menyimpan password pengguna secara permanen di dalam aplikasi mobile." }
      ],
      correct: "C",
      explanation: "Kunci Jawaban 3 (PDF): PKCE mengikat authorization code ke client yang memulai alur lewat code_challenge/code_verifier. Jika code dicegat, penyerang tidak bisa menukarnya. Penting karena aplikasi mobile tidak bisa menyimpan client secret.",
      wrongReasons: {
        A: "PKCE melindungi penukaran authorization code, bukan mengenkripsi payload JWT.",
        B: "HTTPS tetap wajib digunakan bersama PKCE.",
        D: "OAuth 2.0 + PKCE justru menghindari penyimpanan password di aplikasi."
      }
    },
    {
      id: 4,
      slideIndex: 30,
      topic: "Soal 4 · Kasus",
      question: "Sebuah tim menaruh nomor KTP dan password pengguna di payload JWT karena \"token sudah ditandatangani\". Apa kesalahannya dan apa yang sebaiknya dilakukan?",
      options: [
        { key: "A", text: "Tidak ada kesalahan karena signature otomatis mengenkripsi isi payload." },
        { key: "B", text: "JWT hanya di-encode/ditandatangani, isinya terbaca siapa saja; menjamin keutuhan, bukan kerahasiaan. Simpan hanya sub/role/scope di token, data sensitif di server, atau gunakan JWE bila terpaksa." },
        { key: "C", text: "Kesalahannya hanya karena algoritma HS256 kurang panjang." },
        { key: "D", text: "Sebaiknya password ditaruh di Header JWT saja." }
      ],
      correct: "B",
      explanation: "Kunci Jawaban 4 (PDF): JWT hanya di-encode/ditandatangani, isinya terbaca siapa saja; menjamin keutuhan, bukan kerahasiaan. Simpan hanya sub/role/scope di token, data sensitif di server, atau gunakan JWE bila terpaksa.",
      wrongReasons: {
        A: "Salah: tanda tangan (JWS) menjamin keutuhan, bukan kerahasiaan.",
        C: "Algoritma penandatanganan tidak menyembunyikan payload Base64URL.",
        D: "Header JWT juga hanya di-encode Base64URL dan terbaca siapa saja."
      }
    },
    {
      id: 5,
      slideIndex: 30,
      topic: "Soal 5 · Konsep",
      question: "Mengapa access token dibuat berumur pendek dan ada refresh token? Apa risikonya jika refresh token bocor?",
      options: [
        { key: "A", text: "Access token pendek membatasi dampak jika dicuri; refresh token memperbarui tanpa login ulang. Bila refresh token bocor, penyerang bisa terus meminta token baru: gunakan rotasi, deteksi reuse, dan cabut saat logout/perangkat hilang." },
        { key: "B", text: "Agar ukuran database lebih kecil; jika bocor tidak ada risiko." },
        { key: "C", text: "Refresh token dipakai langsung untuk memanggil endpoint /orders." },
        { key: "D", text: "Access token berumur pendek hanya untuk menghemat baterai." }
      ],
      correct: "A",
      explanation: "Kunci Jawaban 5 (PDF): Access token pendek membatasi dampak jika dicuri; refresh token memperbarui tanpa login ulang. Bila refresh token bocor, penyerang bisa terus meminta token baru: gunakan rotasi, deteksi reuse, dan cabut saat logout/perangkat hilang.",
      wrongReasons: {
        B: "Kebocoran refresh token berisiko tinggi karena memberi akses berkepanjangan.",
        C: "Refresh token hanya dikirim ke authorization server, bukan ke resource API.",
        D: "Alasan utamanya adalah membatasi kerusakan jika token dicuri."
      }
    }
  ];

  const answers = {};
  let currentQ = 0;

  function renderQuizSlide(qIdx) {
    if (typeof qIdx === 'number') currentQ = qIdx;
    const q = questions[currentQ];
    const container = document.getElementById('quiz-main-container');
    if (!container) return;

    const chosen = answers[q.id];
    const isAnswered = Boolean(chosen);
    const isCorrect = chosen === q.correct;

    const optionsHtml = q.options.map((opt) => {
      let style = "padding:12px 16px; text-align:left; display:flex; align-items:center; gap:12px; width:100%; transition:all 0.2s;";
      if (isAnswered) {
        if (opt.key === q.correct) style += " border-color:var(--emerald); background:rgba(16,185,129,0.16);";
        else if (opt.key === chosen && !isCorrect) style += " border-color:var(--coral); background:rgba(244,63,94,0.16);";
        else style += " opacity:0.55;";
      }
      return `
        <button class="glass-panel quiz-opt" data-key="${opt.key}" style="${style}" ${isAnswered ? "disabled" : ""}>
          <span class="badge" style="min-width:30px; justify-content:center;">${opt.key}</span>
          <span style="font-size:0.9rem;">${opt.text}</span>
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (isAnswered) {
      const statusBadge = isCorrect
        ? `<span class="badge badge-success">✓ BENAR (+20 Poin)</span>`
        : `<span class="badge badge-danger">✗ BELUM TEPAT (0 Poin)</span>`;
      const wrongDetail = !isCorrect && q.wrongReasons[chosen]
        ? `<p style="margin-top:4px; color:var(--coral); font-size:0.84rem;"><strong>Mengapa ${chosen} kurang tepat:</strong> ${q.wrongReasons[chosen]}</p>`
        : "";
      const nextBtnText = currentQ < questions.length - 1 ? "Lanjut ke Soal Berikutnya →" : "Lihat Hasil Kuis →";
      feedbackHtml = `
        <div class="glass-panel animate-slide-in" style="padding:14px 18px; margin-top:10px; border-left:4px solid ${isCorrect ? 'var(--emerald)' : 'var(--coral)'};">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
            ${statusBadge}
            <span class="text-soft" style="font-size:0.82rem;">Kunci: <strong class="text-emerald">${q.correct}</strong></span>
          </div>
          <p style="font-size:0.86rem; color:#e2e8f0;">${q.explanation}</p>
          ${wrongDetail}
          <div style="display:flex; gap:10px; margin-top:10px;">
            <button id="quiz-next-btn" class="btn btn-primary">${nextBtnText}</button>
            <button id="quiz-reset-btn" class="btn">Ulangi Kuis</button>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span class="badge">${q.topic} (${q.id} / ${questions.length})</span>
        <span class="mono text-soft" style="font-size:0.85rem;">Skor: <strong class="text-cyan">${getScore()} / 100</strong></span>
      </div>
      <div class="glass-panel" style="padding:14px 18px; margin-bottom:10px;">
        <h3 style="font-size:1.05rem; line-height:1.4;">${q.question}</h3>
      </div>
      <div style="display:grid; gap:8px;">${optionsHtml}</div>
      ${feedbackHtml}
    `;

    if (!isAnswered) {
      container.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          answers[q.id] = btn.dataset.key;
          renderQuizSlide(currentQ);
        });
      });
    } else {
      document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
        if (currentQ < questions.length - 1) renderQuizSlide(currentQ + 1);
        else showResultsModal();
      });
      document.getElementById('quiz-reset-btn')?.addEventListener('click', () => {
        resetQuiz();
        renderQuizSlide(0);
      });
    }
  }

  function getScore() {
    return questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 20 : 0), 0);
  }

  function resetQuiz() {
    Object.keys(answers).forEach((k) => delete answers[k]);
    currentQ = 0;
  }

  function showResultsModal() {
    const modal = document.getElementById('quiz-results-modal');
    const body = document.getElementById('quiz-results-body');
    if (!modal || !body) return;
    const score = getScore();
    const correctCount = questions.filter((q) => answers[q.id] === q.correct).length;
    const pct = Math.round((correctCount / questions.length) * 100);
    body.innerHTML = `
      <div style="text-align:center; margin-bottom:16px;">
        <div class="badge" style="margin-bottom:8px;">Hasil Akhir Kuis</div>
        <div style="font-size:2.8rem; font-weight:900; color:var(--cyan);">${score} / 100</div>
        <div style="font-size:1.1rem; font-weight:700;">Benar ${correctCount} dari ${questions.length} (${pct}%)</div>
      </div>
      <div style="display:flex; gap:10px; justify-content:center;">
        <button id="qr-retry" class="btn btn-primary">Ulangi Kuis</button>
        <button id="qr-close" class="btn">Lihat Kunci Jawaban (Slide 32)</button>
      </div>
    `;
    modal.classList.add('open');
    document.getElementById('qr-retry')?.addEventListener('click', () => {
      modal.classList.remove('open');
      resetQuiz();
      renderQuizSlide(0);
    });
    document.getElementById('qr-close')?.addEventListener('click', () => {
      modal.classList.remove('open');
      window.PresentationNav.goTo(31);
    });
  }

  return { renderQuizSlide, resetQuiz };
})();
