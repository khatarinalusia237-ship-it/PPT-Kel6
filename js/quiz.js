// ==========================================================================
// INTERACTIVE QUIZ SYSTEM — FAITHFUL TO PDF PAGE 23 (5 SOAL)
// ==========================================================================

window.QuizSystem = (function () {
  const questions = [
    {
      id: 1,
      kasus: false,
      question: 'Perbedaan autentikasi dan otorisasi yang benar adalah...',
      options: [
        { key: 'A', text: 'Autentikasi menentukan hak akses; otorisasi memastikan identitas' },
        { key: 'B', text: 'Autentikasi memastikan siapa pengguna; otorisasi menentukan apa yang boleh diakses' },
        { key: 'C', text: 'Keduanya sama, hanya beda istilah' },
        { key: 'D', text: 'Autentikasi hanya untuk web, otorisasi untuk mobile' }
      ],
      correct: 'B'
    },
    {
      id: 2,
      kasus: true,
      question: 'KASUS: Khatarina login, lalu mengubah /invoices/101 menjadi /invoices/102 dan melihat tagihan Arya. Penyebab utama dan perbaikannya?',
      options: [
        { key: 'A', text: 'Token terlalu lama; pendekkan exp' },
        { key: 'B', text: 'Password lemah; ganti password' },
        { key: 'C', text: 'API tidak cek kepemilikan objek; tambahkan owner == sub dari token' },
        { key: 'D', text: 'Kurang HTTPS; aktifkan TLS' }
      ],
      correct: 'C'
    },
    {
      id: 3,
      kasus: false,
      question: 'Alur OAuth 2.0 yang direkomendasikan untuk aplikasi Flutter dengan login pengguna adalah...',
      options: [
        { key: 'A', text: 'Implicit' },
        { key: 'B', text: 'Password (ROPC)' },
        { key: 'C', text: 'Client Credentials' },
        { key: 'D', text: 'Authorization Code + PKCE' }
      ],
      correct: 'D'
    },
    {
      id: 4,
      kasus: true,
      question: 'KASUS: Tim menaruh NIK dan nomor HP di payload JWT karena "token sudah ditandatangani, pasti aman". Tanggapan yang tepat?',
      options: [
        { key: 'A', text: 'Tidak aman: payload hanya Base64 sehingga terbaca; signature hanya jaga keaslian' },
        { key: 'B', text: 'Aman: signature mengenkripsi seluruh isi token' },
        { key: 'C', text: 'Aman asalkan memakai HS256' },
        { key: 'D', text: 'Aman jika exp hanya 5 menit' }
      ],
      correct: 'A'
    },
    {
      id: 5,
      kasus: false,
      question: 'Pemeriksaan minimum yang wajib server lakukan pada JWT yang masuk adalah...',
      options: [
        { key: 'A', text: 'Decode Base64 lalu percaya klaim sub' },
        { key: 'B', text: 'Verifikasi signature, exp, iss, dan aud' },
        { key: 'C', text: 'Hanya cek exp' },
        { key: 'D', text: 'Ikuti alg yang tertulis di header token' }
      ],
      correct: 'B'
    }
  ];

  const answers = {};

  function renderQuizSlide() {
    const container = document.getElementById('quiz-main-container');
    if (!container) return;

    const topFour = questions.slice(0, 4);
    const q5 = questions[4];

    const renderCard = (q, isWide = false) => {
      const chosen = answers[q.id];
      const badgeColor = q.kasus ? '#c8102e' : '#5c5650';
      const optLayout = isWide ? 'display:grid;grid-template-columns:1fr 1fr;gap:4px 20px;' : 'display:flex;flex-direction:column;gap:2px;';

      const optsHtml = q.options.map(opt => {
        let cls = 's23-opt-btn';
        if (chosen) {
          if (opt.key === q.correct) cls += ' opt-correct';
          else if (opt.key === chosen) cls += ' opt-wrong';
        }
        return `<button type="button" class="${cls}" data-qid="${q.id}" data-opt="${opt.key}"><strong>${opt.key}.</strong> ${opt.text}</button>`;
      }).join('');

      return `
        <div class="s23-q-card ${q.kasus ? 'kasus' : ''}" style="${isWide ? 'grid-column: 1 / -1;' : ''}">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
            <div style="display:flex;align-items:flex-start;gap:10px;">
              <span style="width:28px;height:28px;border-radius:50%;background:${badgeColor};color:#fff;font-size:13px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${q.id}</span>
              <strong style="font-size:13px;color:#111111;line-height:1.35;">${q.question}</strong>
            </div>
            ${q.kasus ? '<span style="background:#c8102e;color:#fff;font-size:10px;font-weight:800;padding:3px 10px;border-radius:999px;flex-shrink:0;">KASUS</span>' : ''}
          </div>
          <div style="padding-left:38px;${optLayout}">
            ${optsHtml}
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="s23-grid">
        ${topFour.map(q => renderCard(q, false)).join('')}
        ${renderCard(q5, true)}
      </div>
    `;

    // Bind clicks
    container.querySelectorAll('.s23-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = parseInt(btn.dataset.qid, 10);
        const opt = btn.dataset.opt;
        answers[qid] = opt;
        renderQuizSlide();
      });
    });

    // Update score pill
    const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);
    const pill = document.getElementById('quiz-score-pill');
    if (pill) {
      pill.textContent = `Skor: ${score} / 5`;
      pill.style.background = score === 5 ? '#16a34a' : '#111111';
    }

    document.getElementById('quiz-reset-inline')?.addEventListener('click', reset);
  }

  function reset() {
    Object.keys(answers).forEach(k => delete answers[k]);
    renderQuizSlide();
  }

  return { renderQuizSlide, reset };
})();
