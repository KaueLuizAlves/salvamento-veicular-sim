const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume();
      }
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, duration = 0.12, type = 'sine', gainVal = 0.08) {
    const audio = ensureContext();
    if (!audio) return;
    try {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start();
      osc.stop(audio.currentTime + duration);
    } catch (_) {}
  }

  return {
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    isEnabled() {
      return enabled;
    },
    click() {
      tone(520, 0.06, 'triangle', 0.06);
    },
    ok() {
      tone(660, 0.1, 'sine', 0.08);
      setTimeout(() => tone(880, 0.14, 'sine', 0.08), 90);
    },
    alert() {
      tone(190, 0.22, 'sawtooth', 0.12);
      setTimeout(() => tone(150, 0.26, 'sawtooth', 0.12), 140);
    }
  };
})();
