// ==========================================================================
// MAIN APPLICATION BOOTSTRAP & DEMO MANAGER (26 SLIDES, 16:9 SCALED STAGE)
// ==========================================================================

window.DemoManager = (function () {
  const registry = {
    bola: {
      badge: 'DEMO 1 • SLIDE 7–8 (API SECURITY)',
      title: 'Simulasi Serangan BOLA: Mode Rentan vs Mode Aman',
      render: () => window.BolaDemo?.getTemplate(),
      mount: () => window.BolaDemo?.init()
    },
    oauth: {
      badge: 'DEMO 2 • SLIDE 9–14 (OAUTH 2.0)',
      title: 'OAuth 2.0 Authorization Code + PKCE Simulator',
      render: () => window.OAuthDemo?.getTemplate(),
      mount: () => window.OAuthDemo?.init()
    },
    jwt: {
      badge: 'DEMO 3 • SLIDE 15–20 (JWT)',
      title: 'JWT Playground + Validator (Web Crypto HS256)',
      render: () => window.JwtPlayground?.getTemplate(),
      mount: () => window.JwtPlayground?.init()
    },
    practice: {
      badge: 'SIMULASI INTERAKTIF',
      title: 'Simulasi Praktik Materi',
      render: (context) => window.PracticeDemo.getTemplate(context),
      mount: (context) => window.PracticeDemo.init(context)
    }
  };

  function open(key, context) {
    const cfg = registry[key];
    const modal = document.getElementById('demo-modal');
    const badgeEl = document.getElementById('demo-modal-badge');
    const titleEl = document.getElementById('demo-modal-title');
    const bodyEl = document.getElementById('demo-modal-body');
    const panelEl = modal?.querySelector('.demo-modal-panel');
    const activeSlide = document.querySelector('#slide-canvas .pdf-slide');
    if (!cfg || !modal || !bodyEl) return;

    if (badgeEl) badgeEl.textContent = cfg.badge;
    if (titleEl) titleEl.textContent = key === 'practice' ? window.PracticeDemo.getTitle(context) : cfg.title;
    const slideBackground = document.querySelector('#slide-canvas .slide-background');
    if (panelEl && slideBackground) {
      const backgroundImage = window.getComputedStyle(slideBackground).backgroundImage;
      panelEl.style.setProperty('--demo-slide-background', backgroundImage);
    }
    const slideFooter = activeSlide?.querySelector('.pdf-footer');
    const footerBrand = slideFooter?.children[0]?.textContent.trim();
    const footerSource = slideFooter?.querySelector('.pdf-footer-source')?.textContent.trim();
    const footerPage = slideFooter?.querySelector('.pdf-page-num')?.textContent.trim();
    if (footerBrand) document.getElementById('demo-footer-brand').textContent = footerBrand;
    document.getElementById('demo-footer-source').textContent = footerSource || 'SIMULASI INTERAKTIF';
    document.getElementById('demo-footer-page').textContent = footerPage || 'DEMO';
    bodyEl.innerHTML = cfg.render(context) || '';
    applyMemberNames(bodyEl);
    modal.classList.add('open');
    if (cfg.mount) cfg.mount(context);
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
    applyMemberNames(stage);
    const slideElement = stage.querySelector('.pdf-slide');
    if (slideElement) {
      slideElement.dataset.slideNumber = String(index + 1);
    }
    addSlideDecorations(slideElement, index + 1);

    // Bind inline [data-open-demo] triggers inside the slide
    stage.querySelectorAll('[data-open-demo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.DemoManager.open(
          btn.getAttribute('data-open-demo'),
          btn.getAttribute('data-practice')
        );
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
      window.SpeakerNotes?.close();
    }
  });

  // JWT and quiz shortcuts use zero-based slide indexes.
  document.getElementById('btn-jwt')?.addEventListener('click', () => {
    window.PresentationNav.goTo(14);
  });
  document.getElementById('btn-kuis')?.addEventListener('click', () => {
    window.PresentationNav.goTo(23);
  });
  document.getElementById('btn-references')?.addEventListener('click', () => {
    window.PresentationNav.goTo(24);
  });
});

function applyMemberNames(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    node.nodeValue = node.nodeValue
      .replace(/\bAndi\b/g, 'Khatarina')
      .replace(/\bSari\b/g, 'Arya')
      .replace(/\bBudi\b/g, 'Anggun')
      .replace(/\bandi\b/g, 'khatarina')
      .replace(/\bsari\b/g, 'arya')
      .replace(/\bbudi\b/g, 'anggun');
  }
}

function addSlideDecorations(slide, pageNumber) {
  if (!slide) return;

  const isCover = slide.classList.contains('slide-cover');
  const background = document.createElement('div');
  background.className = 'slide-background';
  background.setAttribute('aria-hidden', 'true');
  if (isCover) {
    background.classList.add('cover-background');
    background.style.backgroundImage = 'linear-gradient(125deg, rgba(5, 15, 38, 0.72), rgba(17, 12, 35, 0.58)), url("archive/legacy-presentation/background/background1.jpg")';
  } else {
    const backgroundNumber = Math.min(pageNumber, 26);
    background.style.backgroundImage = `url("archive/legacy-presentation/background/background${backgroundNumber}.jpeg")`;
  }
  slide.prepend(background);

  const animalAvatars = [
    '🐈', '🦉', '🐺', '🦊', '🐼', '🦁', '🐢', '🦋', '🐬', '🦄',
    '🐘', '🦒', '🐸', '🐧', '🦜', '🐙', '🦈', '🐳', '🦓', '🦔',
    '🐇', '🦝', '🐿️', '🦚', '🐍', '🐊', '🐫', '🐄', '🐓', '🦩',
    '🐞', '🐝', '🦕', '🦖'
  ];
  const animalIndex = isCover ? 0 : (pageNumber - 2) % animalAvatars.length;
  const animal = animalAvatars[animalIndex];
  const lifeLayer = document.createElement('div');
  lifeLayer.className = isCover ? 'slide-life-layer cover-life-layer' : 'slide-life-layer';
  lifeLayer.setAttribute('aria-hidden', 'true');
  const spiders = Array.from({ length: 18 }, (_, index) => {
    const top = 5 + index * 5;
    const duration = 14 + (index % 5) * 3;
    const delay = -index * 2.7;
    return `<span class="moving-spider" style="top:${top}%;animation-duration:${duration}s;animation-delay:${delay}s;">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M13 16L5 10L2 5M11 21L4 20L1 23M13 26L6 31L4 37M17 29L15 35L12 39M27 16L35 10L38 5M29 21L36 20L39 23M27 26L34 31L36 37M23 29L25 35L28 39" stroke="#ffe34d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="20" cy="22" rx="8" ry="10" fill="#ed233b" stroke="#fff1a0" stroke-width="1.7"/>
        <circle cx="20" cy="10" r="5" fill="#145de1" stroke="#fff1a0" stroke-width="1.7"/>
        <circle cx="18" cy="9" r="1" fill="#fff"/>
        <circle cx="22" cy="9" r="1" fill="#fff"/>
      </svg>
    </span>`;
  }).join('');
  lifeLayer.innerHTML = `
    <svg class="slide-web slide-web-top" viewBox="0 0 200 200" fill="none">
      <path d="M0 0L200 50M0 0L170 115M0 0L115 170M0 0L50 200M28 7Q24 35 6 43M70 18Q62 69 18 70M122 31Q110 109 31 122M174 43Q160 148 43 174" stroke="currentColor" stroke-width="1.5"/>
    </svg>
    ${isCover ? '' : `<svg class="slide-web slide-web-bottom" viewBox="0 0 200 200" fill="none">
      <path d="M0 0L200 50M0 0L170 115M0 0L115 170M0 0L50 200M28 7Q24 35 6 43M70 18Q62 69 18 70M122 31Q110 109 31 122M174 43Q160 148 43 174" stroke="currentColor" stroke-width="1.5"/>
    </svg>`}
    ${spiders}
    <svg class="buto-avatar" viewBox="0 0 84 108">
      <path d="M27 18L18 4L34 11M57 18L66 4L50 11" fill="#42e62a" stroke="#d7ff70" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="42" cy="29" r="19" fill="#63ff27" stroke="#d7ff70" stroke-width="2.5"/>
      <path d="M13 57Q42 43 71 57L78 80H6L13 57Z" fill="#22d63b" stroke="#a9ff4f" stroke-width="2.5"/>
      <path d="M13 60L4 79M71 60L80 79M29 80L26 103M55 80L58 103" stroke="#50f23f" stroke-width="8" stroke-linecap="round"/>
      <path d="M35 28h2m10 0h2M35 38q7 5 14 0" stroke="#103b18" stroke-width="3" stroke-linecap="round"/>
    </svg>
    <span class="slide-animal">${animal}</span>
  `;
  slide.append(lifeLayer);
}
