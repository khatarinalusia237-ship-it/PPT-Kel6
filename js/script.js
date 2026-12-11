// ==========================================================================
// MAIN APPLICATION BOOTSTRAP & DEMO MANAGER (23 SLIDES, 16:9 SCALED STAGE)
// ==========================================================================

window.DemoManager = (function () {
  const registry = {
    bola: {
      badge: 'DEMO 1 • SLIDE 5–9 (API SECURITY)',
      title: 'Simulasi Serangan BOLA: Mode Rentan vs Mode Aman',
      render: () => window.BolaDemo?.getTemplate(),
      mount: () => window.BolaDemo?.init()
    },
    oauth: {
      badge: 'DEMO 2 • SLIDE 11–14 (OAUTH 2.0)',
      title: 'OAuth 2.0 Authorization Code + PKCE Simulator',
      render: () => window.OAuthDemo?.getTemplate(),
      mount: () => window.OAuthDemo?.init()
    },
    jwt: {
      badge: 'DEMO 3 • SLIDE 16–19 (JWT)',
      title: 'JWT Playground + Validator (Web Crypto HS256)',
      render: () => window.JwtPlayground?.getTemplate(),
      mount: () => window.JwtPlayground?.init()
    }
  };

  function open(key) {
    const cfg = registry[key];
    const modal = document.getElementById('demo-modal');
    const badgeEl = document.getElementById('demo-modal-badge');
    const titleEl = document.getElementById('demo-modal-title');
    const bodyEl = document.getElementById('demo-modal-body');
    if (!cfg || !modal || !bodyEl) return;

    if (badgeEl) badgeEl.textContent = cfg.badge;
    if (titleEl) titleEl.textContent = cfg.title;
    bodyEl.innerHTML = cfg.render() || '';
    modal.classList.add('open');
    if (cfg.mount) cfg.mount();
  }

  function close() {
    document.getElementById('demo-modal')?.classList.remove('open');
  }

  return { open, close };
})();

document.addEventListener('DOMContentLoaded', () => {
  const slides = window.SLIDES_DATA || [];
  const stage = document.getElementById('slide-canvas');
  const stageWrapper = document.getElementById('stage-wrapper');
  const tocGrid = document.getElementById('toc-grid');
  const sectionPill = document.getElementById('section-pill');
  const appEl = document.getElementById('app');
  const tocSlideCount = document.getElementById('toc-slide-count');

  function updateStageScale() {
    if (!stageWrapper || !stage) return;
    const rect = stageWrapper.getBoundingClientRect();
    const padX = 36;
    const padY = 74;
    const availW = Math.max(320, rect.width - padX);
    const availH = Math.max(200, rect.height - padY);
    const scale = Math.min(availW / 1280, availH / 720, 1.35);
    stage.style.setProperty('--stage-scale', scale.toFixed(4));
  }

  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', () => setTimeout(updateStageScale, 80));
  updateStageScale();

  if (tocSlideCount) tocSlideCount.textContent = String(slides.length);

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

    // Stop any running diagram animation from previous slide
    if (window.DiagramAnimator) window.DiagramAnimator.stopAll();

    appEl.setAttribute('data-theme', slide.theme || 'intro');
    if (sectionPill) sectionPill.textContent = slide.section.replace(/^BAGIAN \d+ • /, '');

    if (tocGrid) {
      tocGrid.querySelectorAll('.toc-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
      });
    }

    stage.innerHTML = `<div class="animate-slide-in" style="width:1280px;height:720px;">${slide.html}</div>`;

    // Bind inline [data-open-demo] triggers inside the slide
    stage.querySelectorAll('[data-open-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.DemoManager.open(btn.getAttribute('data-open-demo'));
      });
    });

    if (window.PresentationAudio) window.PresentationAudio.onSlideChange(index);
    if (slide.onMount) slide.onMount();
    if (window.SpeakerNotes) window.SpeakerNotes.update(index);
  }

  if (window.SpeakerNotes) window.SpeakerNotes.init();
  window.PresentationNav.init(slides.length, renderSlide);

  // LAB / DEMO Modal
  const labModal = document.getElementById('lab-modal');
  document.getElementById('btn-lab')?.addEventListener('click', () => labModal?.classList.add('open'));
  document.getElementById('btn-lab-close')?.addEventListener('click', () => labModal?.classList.remove('open'));
  labModal?.addEventListener('click', (e) => { if (e.target === labModal) labModal.classList.remove('open'); });

  document.querySelectorAll('.lab-launch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slideIdx = parseInt(btn.getAttribute('data-slide'), 10);
      const demoKey = btn.getAttribute('data-demo');
      labModal?.classList.remove('open');
      if (!Number.isNaN(slideIdx)) window.PresentationNav.goTo(slideIdx);
      if (demoKey) window.DemoManager.open(demoKey);
    });
  });

  document.querySelectorAll('.lab-jump').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-slide'), 10);
      labModal?.classList.remove('open');
      window.PresentationNav.goTo(idx);
    });
  });

  // Demo Modal close
  const demoModal = document.getElementById('demo-modal');
  document.getElementById('btn-demo-close')?.addEventListener('click', () => window.DemoManager.close());
  demoModal?.addEventListener('click', (e) => { if (e.target === demoModal) window.DemoManager.close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      labModal?.classList.remove('open');
      window.DemoManager.close();
    }
  });

  // Kuis shortcut -> Slide 23 (index 22)
  document.getElementById('btn-kuis')?.addEventListener('click', () => {
    window.PresentationNav.goTo(22);
  });
});
