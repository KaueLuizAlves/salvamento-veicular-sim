const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.08, type = 'sine', gainVal = 0.06, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const startTime = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function vibrate(pattern) {
    if (!enabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch (_) {}
    }
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
    },
    isEnabled() {
      return enabled;
    },
    toggle() {
      enabled = !enabled;
      if (enabled) {
        tone(580, 0.07, 'triangle', 0.06);
      }
      return enabled;
    },
    click() {
      tone(440, 0.045, 'sine', 0.045);
    },
    ok() {
      tone(523.25, 0.07, 'triangle', 0.06, 0);
      tone(783.99, 0.1, 'triangle', 0.065, 0.065);
      vibrate(25);
    },
    alert() {
      tone(220, 0.12, 'sawtooth', 0.055, 0);
      tone(165, 0.16, 'sawtooth', 0.055, 0.1);
      vibrate([45, 35, 45]);
    }
  };
})();
