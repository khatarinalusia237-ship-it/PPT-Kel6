// ==========================================================================
// MAIN APPLICATION BOOTSTRAP
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const slides = window.SLIDES_DATA || [];
  const stage = document.getElementById('slide-canvas');
  const tocGrid = document.getElementById('toc-grid');
  const sectionPill = document.getElementById('section-pill');
  const appEl = document.getElementById('app');

  // Populate Table of Contents
  if (tocGrid) {
    tocGrid.innerHTML = slides.map((s, idx) => `
      <button class="toc-item" data-index="${idx}">
        <div class="toc-item-num">SLIDE ${idx + 1} • ${s.section}</div>
        <div class="toc-item-title">${s.title}</div>
      </button>
    `).join('');

    tocGrid.querySelectorAll('.toc-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        window.PresentationNav.goTo(idx);
      });
    });
  }

  function renderSlide(index) {
    const slide = slides[index];
    if (!slide || !stage) return;

    // Update theme
    appEl.setAttribute('data-theme', slide.theme || 'api');
    if (sectionPill) sectionPill.textContent = slide.section;

    // Update TOC active state
    if (tocGrid) {
      tocGrid.querySelectorAll('.toc-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
      });
    }

    // Background image if specified
    const bgHtml = slide.bg
      ? `<img src="${slide.bg}" alt="" class="slide-bg-img" loading="lazy" />`
      : '';

    stage.innerHTML = `
      ${bgHtml}
      <div class="slide-content animate-slide-in">
        ${slide.html}
      </div>
    `;

    // Initialize interactive slide hooks
    if (slide.onMount) {
      slide.onMount();
    }

    // Update speaker notes
    if (window.SpeakerNotes) {
      window.SpeakerNotes.update(index);
    }
  }

  if (window.SpeakerNotes) window.SpeakerNotes.init();
  window.PresentationNav.init(slides.length, renderSlide);

  // LAB / DEMO & KUIS quick navigation
  const labModal = document.getElementById('lab-modal');
  document.getElementById('btn-lab')?.addEventListener('click', () => labModal?.classList.add('open'));
  document.getElementById('btn-lab-close')?.addEventListener('click', () => labModal?.classList.remove('open'));
  labModal?.addEventListener('click', (e) => { if (e.target === labModal) labModal.classList.remove('open'); });
  document.querySelectorAll('.lab-jump').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-slide'), 10);
      labModal?.classList.remove('open');
      window.PresentationNav.goTo(idx);
    });
  });
  document.getElementById('btn-kuis')?.addEventListener('click', () => {
    window.PresentationNav.goTo(30); // Slide 31 (Kuis)
  });
});

