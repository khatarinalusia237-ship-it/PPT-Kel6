// Original synthesized transition cues for the interactive presentation.
window.PresentationAudio = (function () {
  let context = null;
  let masterGain = null;
  let enabled = false;
  let currentSlide = 0;
  const activeOscillators = new Set();
  const button = document.getElementById('btn-audio');

  function updateButton(label, pressed, accessibleLabel) {
    if (!button) return;
    button.textContent = label;
    button.setAttribute('aria-pressed', String(pressed));
    button.setAttribute('aria-label', accessibleLabel);
    button.title = accessibleLabel;
  }

  function ensureAudioContext() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      updateButton('♪', false, 'Audio tidak tersedia');
      if (button) {
        button.disabled = true;
        button.title = 'Browser ini tidak mendukung Web Audio.';
      }
      return false;
    }

    if (!context) {
      context = new AudioContextConstructor();
      masterGain = context.createGain();
      masterGain.gain.value = 0.45;
      masterGain.connect(context.destination);
    }
    return true;
  }

  function stopCue() {
    activeOscillators.forEach((oscillator) => oscillator.stop());
    activeOscillators.clear();
  }

  function playNote(frequency, startAt, duration, volume, type) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const attack = Math.min(0.35, duration / 4);
    const releaseAt = startAt + duration;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.exponentialRampToValueAtTime(volume, startAt + attack);
    envelope.gain.setValueAtTime(volume, releaseAt - Math.min(0.6, duration / 3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, releaseAt);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.onended = () => activeOscillators.delete(oscillator);
    activeOscillators.add(oscillator);
    oscillator.start(startAt);
    oscillator.stop(releaseAt + 0.05);
  }

  function playSuspenseCue() {
    stopCue();
    const start = context.currentTime + 0.04;
    playNote(82.41, start, 5.2, 0.16, 'sine');
    playNote(123.47, start, 4.7, 0.14, 'triangle');
    [0, 0.72, 1.44, 2.16, 2.88, 3.6].forEach((delay, index) => {
      playNote([220, 233.08, 293.66, 233.08, 311.13, 349.23][index], start + delay, 0.62, 0.2, 'triangle');
    });
  }

  function playFarewellCue() {
    stopCue();
    const start = context.currentTime + 0.04;
    const melody = [
      [440, 0], [554.37, 0.72], [659.25, 1.44], [880, 2.16],
      [739.99, 3.05], [659.25, 3.82], [554.37, 4.59], [493.88, 5.36],
      [440, 6.13], [554.37, 6.9], [659.25, 7.67], [880, 8.44]
    ];
    [[220, 0], [277.18, 2.4], [329.63, 4.8], [220, 7.2]].forEach(([frequency, delay]) => {
      playNote(frequency, start + delay, 2.5, 0.11, 'sine');
    });
    melody.forEach(([frequency, delay]) => {
      playNote(frequency, start + delay, 0.9, 0.24, 'triangle');
    });
  }

  function playActivationCue() {
    stopCue();
    const start = context.currentTime + 0.04;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      playNote(frequency, start + index * 0.16, 0.42, 0.28, 'sine');
    });
  }

  function playForCurrentSlide() {
    if (!enabled || !context || context.state !== 'running') return;
    if (currentSlide === 1) playSuspenseCue();
    else if (currentSlide === 34) playFarewellCue();
    else stopCue();
  }

  async function toggle() {
    if (!ensureAudioContext()) return;

    if (enabled) {
      enabled = false;
      stopCue();
      updateButton('♫', false, 'Audio mati');
      return;
    }

    try {
      await context.resume();
      enabled = true;
      updateButton('♫', true, 'Audio aktif');
      if (currentSlide === 1 || currentSlide === 34) {
        window.setTimeout(playForCurrentSlide, 900);
      } else {
        playActivationCue();
      }
    } catch (error) {
      enabled = false;
      updateButton('!', false, 'Audio gagal');
      if (button) button.title = `Audio tidak dapat dimulai: ${error.message}`;
    }
  }

  function onSlideChange(index) {
    currentSlide = index;
    if (enabled) playForCurrentSlide();
  }

  if (button) button.addEventListener('click', toggle);

  return { onSlideChange };
})();
