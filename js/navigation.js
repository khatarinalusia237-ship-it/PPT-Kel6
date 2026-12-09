// ==========================================================================
// NAVIGATION & PRESENTATION CONTROLS
// ==========================================================================

window.PresentationNav = (function () {
  let currentIndex = 0;
  let totalSlides = 27;
  let onSlideChangeCallback = null;

  function init(total, onChange) {
    totalSlides = total;
    onSlideChangeCallback = onChange;

    // Button listeners
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnHome = document.getElementById('btn-home');
    const btnToc = document.getElementById('btn-toc');
    const btnTocClose = document.getElementById('btn-toc-close');
    const btnFullscreen = document.getElementById('btn-fullscreen');
    const btnPresent = document.getElementById('btn-present-mode');
    const tocModal = document.getElementById('toc-modal');

    if (btnPrev) btnPrev.addEventListener('click', prev);
    if (btnNext) btnNext.addEventListener('click', next);
    if (btnHome) btnHome.addEventListener('click', () => goTo(0));

    if (btnToc && tocModal) {
      btnToc.addEventListener('click', () => tocModal.classList.add('open'));
    }
    if (btnTocClose && tocModal) {
      btnTocClose.addEventListener('click', () => tocModal.classList.remove('open'));
    }
    if (tocModal) {
      tocModal.addEventListener('click', (e) => {
        if (e.target === tocModal) tocModal.classList.remove('open');
      });
    }

    if (btnFullscreen) {
      btnFullscreen.addEventListener('click', toggleFullscreen);
    }

    if (btnPresent) {
      btnPresent.addEventListener('click', () => {
        document.body.classList.toggle('presentation-mode');
        btnPresent.classList.toggle('active');
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      const tag = e.target.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'n') {
        if (window.SpeakerNotes) window.SpeakerNotes.toggle();
      } else if (e.key === 'Escape') {
        if (tocModal && tocModal.classList.contains('open')) {
          tocModal.classList.remove('open');
        } else if (document.body.classList.contains('presentation-mode')) {
          document.body.classList.remove('presentation-mode');
          if (btnPresent) btnPresent.classList.remove('active');
        }
      }
    });

    // Hash support (#slide-5)
    const hashMatch = window.location.hash.match(/slide-(\d+)/);
    if (hashMatch) {
      const idx = parseInt(hashMatch[1], 10) - 1;
      if (idx >= 0 && idx < totalSlides) {
        currentIndex = idx;
      }
    }

    goTo(currentIndex);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function goTo(index) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    currentIndex = index;

    window.history.replaceState(null, '', `#slide-${currentIndex + 1}`);

    const counter = document.getElementById('slide-counter');
    if (counter) counter.textContent = `${currentIndex + 1} / ${totalSlides}`;

    const progress = document.getElementById('progress-fill');
    if (progress) progress.style.width = `${((currentIndex + 1) / totalSlides) * 100}%`;

    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    if (btnPrev) btnPrev.disabled = currentIndex === 0;
    if (btnNext) btnNext.disabled = currentIndex === totalSlides - 1;

    const tocModal = document.getElementById('toc-modal');
    if (tocModal) tocModal.classList.remove('open');

    if (onSlideChangeCallback) onSlideChangeCallback(currentIndex);
  }

  function next() {
    if (currentIndex < totalSlides - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  return { init, goTo, next, prev, getCurrent: () => currentIndex };
})();

