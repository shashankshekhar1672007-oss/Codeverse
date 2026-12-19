const MUTE_KEY = "codeverse_sound_muted";
const VOLUME_KEY = "codeverse_sound_volume";

let audioCtx = null;
let engineCleanup = null;
let lastClickAt = 0;

function getAudioConstructor() {
  if (typeof window === "undefined") return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

export function isSoundMuted() {
  return typeof localStorage !== "undefined" && localStorage.getItem(MUTE_KEY) === "1";
}

export function setSoundMuted(muted) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  }
}

export function getSoundVolume() {
  if (typeof localStorage === "undefined") return 1;
  const raw = Number(localStorage.getItem(VOLUME_KEY));
  if (!Number.isFinite(raw) || localStorage.getItem(VOLUME_KEY) === null) return 1;
  return Math.max(0, Math.min(1, raw));
}

export function setSoundVolume(value) {
  const clamped = Math.max(0, Math.min(1, Number(value) || 0));
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(VOLUME_KEY, String(clamped));
  }
  return clamped;
}

function getOrCreateContext() {
  const Ctx = getAudioConstructor();
  if (!Ctx) return null;
  if (!audioCtx || audioCtx.state === "closed") {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

export async function unlockAudio() {
  if (isSoundMuted()) return null;
  const ctx = getOrCreateContext();
  if (!ctx) return null;
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return null;
    }
  }
  return ctx.state === "running" ? ctx : null;
}

async function playSequence(notes) {
  const masterGain = getSoundVolume();
  if (isSoundMuted() || masterGain <= 0) return;
  const ctx = await unlockAudio();
  if (!ctx) return;

  try {
    const base = ctx.currentTime + 0.005;
    for (const note of notes) {
      const {
        freq,
        endFreq = null,
        duration = 0.12,
        type = "sine",
        volume = 0.16,
        delay = 0,
      } = note;

      const scaledVolume = Math.max(0.002, Math.min(0.32, volume * masterGain));
      const start = base + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
      }

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(scaledVolume, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.025);
    }
  } catch {
    // Ignore transient browser audio restrictions
  }
}

export function initSoundEngine() {
  if (typeof window === "undefined") return () => {};
  if (engineCleanup) return engineCleanup;

  const warmUp = () => {
    unlockAudio();
  };

  const onInteractiveClick = (event) => {
    if (isSoundMuted()) return;
    const target = event.target?.closest?.("button, a, summary, [role='button']");
    if (!target) return;
    if (target.dataset?.muteToggle === "true" || target.disabled) return;
    const now = performance.now();
    if (now - lastClickAt < 45) return;
    lastClickAt = now;
    soundFx.click();
  };

  window.addEventListener("pointerdown", warmUp, { passive: true, capture: true });
  window.addEventListener("keydown", warmUp, { passive: true, capture: true });
  window.addEventListener("click", onInteractiveClick, { passive: true, capture: true });

  engineCleanup = () => {
    window.removeEventListener("pointerdown", warmUp, { capture: true });
    window.removeEventListener("keydown", warmUp, { capture: true });
    window.removeEventListener("click", onInteractiveClick, { capture: true });
    engineCleanup = null;
  };
  return engineCleanup;
}

export const soundFx = {
  click() {
    playSequence([{ freq: 680, endFreq: 480, duration: 0.055, type: "triangle", volume: 0.1 }]);
  },
  pass() {
    playSequence([
      { freq: 523.25, duration: 0.12, type: "triangle", volume: 0.16, delay: 0 },
      { freq: 659.25, duration: 0.14, type: "triangle", volume: 0.16, delay: 0.075 },
      { freq: 783.99, duration: 0.2, type: "sine", volume: 0.18, delay: 0.15 },
    ]);
  },
  error() {
    playSequence([
      { freq: 240, endFreq: 190, duration: 0.14, type: "sawtooth", volume: 0.11, delay: 0 },
      { freq: 185, endFreq: 135, duration: 0.18, type: "triangle", volume: 0.13, delay: 0.1 },
    ]);
  },
  coin() {
    playSequence([
      { freq: 987.77, duration: 0.09, type: "sine", volume: 0.15, delay: 0 },
      { freq: 1318.51, duration: 0.18, type: "sine", volume: 0.18, delay: 0.065 },
    ]);
  },
  fanfare() {
    playSequence([
      { freq: 523.25, duration: 0.14, type: "triangle", volume: 0.17, delay: 0 },
      { freq: 659.25, duration: 0.14, type: "triangle", volume: 0.17, delay: 0.09 },
      { freq: 783.99, duration: 0.15, type: "triangle", volume: 0.18, delay: 0.18 },
      { freq: 1046.5, duration: 0.34, type: "sine", volume: 0.2, delay: 0.27 },
    ]);
  },
};
