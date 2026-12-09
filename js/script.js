// ==========================================================================
// MAIN APPLICATION BOOTSTRAP
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const slides = window.SLIDES_DATA || [];
  const contentBackground = 'archive/legacy-presentation/background/background1.jpg';
  const stage = document.getElementById('slide-canvas');
  const tocGrid = document.getElementById('toc-grid');
  const sectionPill = document.getElementById('section-pill');
  const appEl = document.getElementById('app');
  const tocSlideCount = document.getElementById('toc-slide-count');
  const referencesList = document.getElementById('references-list');
  const referencesSlide = slides.find((slide) => slide.title === 'Referensi dan Catatan Penggunaan AI');

  if (tocSlideCount) tocSlideCount.textContent = String(slides.length);
  if (referencesList && referencesSlide) {
    const referenceTemplate = document.createElement('template');
    referenceTemplate.innerHTML = referencesSlide.html;
    const sourceReferences = referenceTemplate.content.querySelector('.reference-list');
    if (sourceReferences) {
      referencesList.innerHTML = sourceReferences.innerHTML;
    }
  }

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
    if (sectionPill) sectionPill.textContent = slide.section.replace(/^BAGIAN \d+ • /, '');

    // Update TOC active state
    if (tocGrid) {
      tocGrid.querySelectorAll('.toc-item').forEach((el, i) => {
        el.classList.toggle('active', i === index);
      });
    }

    stage.classList.toggle('legacy-theme', index > 0);
    stage.classList.toggle('legacy-cover-active', index === 0);
    appEl.classList.toggle('legacy-presentation', index > 0);
    appEl.classList.toggle('legacy-cover-active', index === 0);

    // Slide 2 maps to background2 through slide 34 to background34; the final slide returns to background1.
    const background = index === 0
      ? ''
      : index === 34
        ? 'archive/legacy-presentation/background/background1.jpg'
        : `archive/legacy-presentation/background/background${index + 1}.jpeg`;
    const bgHtml = background
      ? `<img src="${background}" alt="" class="slide-bg-img" />`
      : '';

    stage.innerHTML = `
      ${bgHtml}
      <div class="slide-content animate-slide-in">
        ${slide.html}
      </div>
    `;
    if (window.PresentationAudio) window.PresentationAudio.onSlideChange(index);
    const coverTotal = stage.querySelector('.legacy-cover-count span:last-child');
    if (coverTotal) coverTotal.textContent = String(slides.length);

    const decor = document.createElement('div');
    decor.className = 'legacy-slide-decor';
    decor.classList.toggle('closing-decor', index === 34);
    decor.setAttribute('aria-hidden', 'true');

    const web = document.createElement('span');
    web.className = 'legacy-web';
    decor.append(web);

    for (let spiderIndex = 0; spiderIndex < 8; spiderIndex++) {
      const spider = document.createElement('span');
      spider.className = 'legacy-spider';
      spider.textContent = '🕷️';
      spider.style.setProperty('--spider-delay', `${-spiderIndex * 2.4}s`);
      spider.style.setProperty('--spider-lane', `${18 + spiderIndex * 9}%`);
      spider.style.setProperty('--spider-speed', `${16 + (spiderIndex % 3) * 3}s`);
      decor.append(spider);
    }

    const human = document.createElement('span');
    human.className = 'legacy-green-human';
    human.innerHTML = `
      <svg viewBox="0 0 100 132" role="img" aria-label="Avatar manusia hijau">
        <path d="M31 47c-10-4-17 0-21 9L3 74c-2 6 1 11 6 12 4 1 7-2 9-6l10-14 3 21 9-3-1-26-8-11zm38 0c10-4 17 0 21 9l7 18c2 6-1 11-6 12-4 1-7-2-9-6L70 66l-3 21-9-3 1-26 8-11z" fill="#43bd59" stroke="#153a28" stroke-width="3"/>
        <path d="M36 81h29l3 22 7 17c2 4 0 7-4 7H62c-3 0-5-2-5-5l-6-20-5 20c-1 3-3 5-6 5H29c-4 0-6-3-4-7l8-17 3-22z" fill="#274332" stroke="#153a28" stroke-width="3"/>
        <path d="M35 43c4-5 9-7 15-7s12 2 16 7l7 28-8 15H35l-8-15 8-28z" fill="#54d36a" stroke="#153a28" stroke-width="3"/>
        <circle cx="50" cy="27" r="17" fill="#54d36a" stroke="#153a28" stroke-width="3"/>
        <circle cx="44" cy="26" r="2.8" fill="#ffe942"/><circle cx="56" cy="26" r="2.8" fill="#ffe942"/>
        <path d="M44 34q6 5 12 0" fill="none" stroke="#153a28" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    decor.append(human);

    const animals = ['🦖', '🐉', '🦍', '🐺', '🦈', '🦅', '🐲', '🦏', '🐅', '🦊'];
    const beast = document.createElement('span');
    beast.className = 'legacy-beast';
    beast.textContent = animals[index % animals.length];
    decor.append(beast);

    if (index === 34) {
      const closingAvatarElements = [];
      const techAvatar = document.createElement('span');
      techAvatar.className = 'closing-avatar closing-tech-avatar';
      techAvatar.innerHTML = `
        <svg viewBox="0 0 100 112" role="img" aria-label="Avatar robot teknologi">
          <path d="M50 4v12" stroke="#62e8ff" stroke-width="5" stroke-linecap="round"/>
          <circle cx="50" cy="8" r="5" fill="#ffe942"/>
          <rect x="17" y="21" width="66" height="48" rx="15" fill="#123d70" stroke="#62e8ff" stroke-width="4"/>
          <rect x="25" y="29" width="50" height="31" rx="9" fill="#07172e"/>
          <circle cx="39" cy="43" r="5" fill="#ffe942"/>
          <circle cx="61" cy="43" r="5" fill="#ffe942"/>
          <path d="M39 54h22M17 37H7v18h10m66-18h10v18H83M34 70v10h32V70" fill="none" stroke="#62e8ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M27 81h46l7 23H20z" fill="#1c63a2" stroke="#62e8ff" stroke-width="4" stroke-linejoin="round"/>
          <path d="M40 89h20" stroke="#ffe942" stroke-width="4" stroke-linecap="round"/>
        </svg>`;
      decor.append(techAvatar);
      closingAvatarElements.push(techAvatar);

      const webHero = document.createElement('span');
      webHero.className = 'closing-avatar closing-web-hero';
      webHero.innerHTML = `
        <svg viewBox="0 0 100 120" role="img" aria-label="Pahlawan laba-laba orisinal">
          <path d="M31 49 14 58 7 82l15 5 10-17m37-21 17 9 7 24-15 5-10-17" fill="#5035a6" stroke="#9e8cff" stroke-width="4" stroke-linejoin="round"/>
          <path d="m33 67 34 0 9 37-14 3-12-25-12 25-14-3z" fill="#242b69" stroke="#9e8cff" stroke-width="4" stroke-linejoin="round"/>
          <path d="M31 38c0-17 8-27 19-27s19 10 19 27l-7 27H38z" fill="#46339a" stroke="#9e8cff" stroke-width="4"/>
          <path d="m36 36 11 3-8 7m25-10-11 3 8 7" fill="#72ecff" stroke="#d7fbff" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="m50 48-5 5 5 2-4 5 5-2 4 2-2-5 4-2-5-5z" fill="#ffe942"/>
        </svg>`;
      decor.append(webHero);
      closingAvatarElements.push(webHero);

      const closingAvatars = ['🧑‍💻', '🤖', '🦊', '🐼', '🦉', '🐲'];
      closingAvatars.forEach((avatar) => {
        const element = document.createElement('span');
        element.className = 'closing-avatar closing-friend';
        element.textContent = avatar;
        decor.append(element);
        closingAvatarElements.push(element);
      });

      const slots = [
        { x: 7, y: 9 }, { x: 31, y: 9 }, { x: 55, y: 9 }, { x: 79, y: 9 },
        { x: 7, y: 88 }, { x: 31, y: 88 }, { x: 55, y: 88 }, { x: 79, y: 88 }
      ];
      for (let slotIndex = slots.length - 1; slotIndex > 0; slotIndex--) {
        const randomIndex = Math.floor(Math.random() * (slotIndex + 1));
        [slots[slotIndex], slots[randomIndex]] = [slots[randomIndex], slots[slotIndex]];
      }
      closingAvatarElements.forEach((avatar, avatarIndex) => {
        avatar.style.setProperty('--avatar-x', `${slots[avatarIndex].x}%`);
        avatar.style.setProperty('--avatar-y', `${slots[avatarIndex].y}%`);
      });

      const closingMessage = stage.querySelector('.closing-message');
      if (closingMessage) {
        let letterIndex = 0;
        closingMessage.setAttribute('aria-label', closingMessage.textContent.trim().replace(/\s+/g, ' '));
        closingMessage.querySelectorAll(':scope > span').forEach((line) => {
          const text = line.textContent;
          line.setAttribute('aria-hidden', 'true');
          line.textContent = '';
          Array.from(text).forEach((character) => {
            const letter = document.createElement('span');
            letter.className = 'closing-letter';
            letter.textContent = character === ' ' ? '\u00a0' : character;
            letter.style.setProperty('--letter-index', letterIndex++);
            line.append(letter);
          });
        });
      }
    }

    stage.append(decor);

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
  const referencesModal = document.getElementById('references-modal');
  document.getElementById('btn-references')?.addEventListener('click', () => referencesModal?.classList.add('open'));
  document.getElementById('btn-references-close')?.addEventListener('click', () => referencesModal?.classList.remove('open'));
  referencesModal?.addEventListener('click', (e) => {
    if (e.target === referencesModal) referencesModal.classList.remove('open');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') referencesModal?.classList.remove('open');
  });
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

// Keep the archived standalone deck usable without running it in the current app.
document.addEventListener('DOMContentLoaded', () => {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return;

  const dots = document.getElementById('slide-dots');
  const previous = document.getElementById('prev-slide');
  const next = document.getElementById('next-slide');
  const currentNumber = document.getElementById('current-number');
  const progress = document.getElementById('progress-fill');
  const humanTemplate = document.getElementById('human-avatar-template');

  if (!dots || !previous || !next || !currentNumber || !progress || !humanTemplate) {
    throw new Error('Legacy presentation markup is incomplete.');
  }

  const monsterTypes = ['🐲', '🐺', '🦖', '🦇', '🐉', '🦈', '🦂', '🐙', '🦍', '🐊'];
  let current = 0;

  slides.forEach((slide, index) => {
    const human = humanTemplate.content.firstElementChild.cloneNode(true);
    slide.append(human);

    const beast = document.createElement('span');
    beast.className = 'slide-beast';
    beast.setAttribute('aria-hidden', 'true');
    beast.textContent = monsterTypes[index % monsterTypes.length];
    slide.append(beast);

    for (let spiderIndex = 0; spiderIndex < 8; spiderIndex++) {
      const spider = document.createElement('span');
      spider.className = 'slide-spider';
      spider.setAttribute('aria-hidden', 'true');
      spider.textContent = '🕷️';
      spider.style.setProperty('--spider-delay', `${-spiderIndex * 4}s`);
      spider.style.setProperty('--spider-lane', `${42 + (spiderIndex % 3) * 12}px`);
      slide.append(spider);
    }

    const dot = document.createElement('button');
    dot.className = 'slide-dot';
    dot.type = 'button';
    dot.setAttribute('aria-label', `Buka halaman ${index + 1}`);
    dot.addEventListener('click', () => showSlide(index));
    dots.append(dot);
  });

  const dotButtons = [...dots.children];
  const totalNumber = document.getElementById('total-number');
  if (totalNumber) totalNumber.textContent = String(slides.length).padStart(2, '0');

  function showSlide(index) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== current;
      slide.classList.toggle('active', slideIndex === current);
    });
    dotButtons.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === current);
      if (dotIndex === current) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    currentNumber.textContent = String(current + 1).padStart(2, '0');
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    history.replaceState(null, '', `#slide-${current + 1}`);
  }

  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  document.querySelectorAll('[data-go]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showSlide(Number(link.dataset.go));
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      showSlide(current + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      showSlide(current - 1);
    } else if (event.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } else if (event.key === 'Home') showSlide(0);
    else if (event.key === 'End') showSlide(slides.length - 1);
  });

  const startAt = Number(location.hash.match(/^#slide-(\d+)$/)?.[1] || 1) - 1;
  showSlide(startAt);
});
