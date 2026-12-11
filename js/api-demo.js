// ==========================================================================
// DIAGRAM SEQUENCE ANIMATOR (SLIDES 5, 7, 20)
// ==========================================================================

window.DiagramAnimator = (function () {
  let activeTimer = null;

  function stopAll() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function create({ totalSteps, intervalMs = 1250, onRender, ids }) {
    stopAll();
    let currentStep = 1;
    let isPlaying = true;

    const btnPrev = document.getElementById(ids.prev);
    const btnNext = document.getElementById(ids.next);
    const btnStop = document.getElementById(ids.stop);
    const btnReplay = document.getElementById(ids.replay);
    const progressEl = document.getElementById(ids.progress);

    function stopAuto() {
      isPlaying = false;
      stopAll();
      updateControls();
    }

    function updateControls() {
      if (progressEl) progressEl.textContent = `Tahap ${currentStep} dari ${totalSteps}`;
      if (btnPrev) btnPrev.disabled = currentStep <= 1;
      if (btnNext) btnNext.disabled = currentStep >= totalSteps;
      if (btnStop) {
        btnStop.disabled = !isPlaying;
        btnStop.textContent = isPlaying ? '⏹ Stop' : '⏹ Berhenti';
      }
    }

    function render() {
      updateControls();
      if (onRender) onRender(currentStep, isPlaying);
    }

    function startAuto() {
      stopAll();
      isPlaying = true;
      render();
      activeTimer = setInterval(() => {
        if (currentStep < totalSteps) {
          currentStep++;
          render();
        } else {
          stopAuto();
        }
      }, intervalMs);
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', () => {
        stopAuto();
        if (currentStep > 1) {
          currentStep--;
          render();
        }
      });
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        stopAuto();
        if (currentStep < totalSteps) {
          currentStep++;
          render();
        }
      });
    }

    if (btnStop) {
      btnStop.addEventListener('click', () => {
        stopAuto();
      });
    }

    if (btnReplay) {
      btnReplay.addEventListener('click', () => {
        currentStep = 1;
        startAuto();
      });
    }

    startAuto();

    return {
      stopAuto,
      refresh: render,
      getStep: () => currentStep
    };
  }

  return { create, stopAll };
})();
