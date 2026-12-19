const MUTE_KEY = "codeverse_sound_muted";

let audioCtx = null;

function getContext() {
  if (typeof window === "undefined") return null;
  if (localStorage.getItem(MUTE_KEY) === "1") return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function tone(freq, duration = 0.09, type = "sine", volume = 0.045, delay = 0) {
  const ctx = getContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Audio playback can be blocked before first user gesture
  }
}

export function isSoundMuted() {
  return typeof localStorage !== "undefined" && localStorage.getItem(MUTE_KEY) === "1";
}

export function setSoundMuted(muted) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  }
}

export const soundFx = {
  click() {
    tone(620, 0.05, "triangle", 0.028);
  },
  pass() {
    tone(523.25, 0.1, "sine", 0.045, 0);
    tone(659.25, 0.14, "sine", 0.045, 0.07);
  },
  error() {
    tone(220, 0.12, "sawtooth", 0.03, 0);
    tone(175, 0.15, "sawtooth", 0.025, 0.09);
  },
  coin() {
    tone(880, 0.08, "sine", 0.04, 0);
    tone(1174.66, 0.14, "sine", 0.045, 0.06);
  },
  fanfare() {
    tone(523.25, 0.12, "triangle", 0.05, 0);
    tone(659.25, 0.12, "triangle", 0.05, 0.08);
    tone(783.99, 0.12, "triangle", 0.05, 0.16);
    tone(1046.5, 0.28, "triangle", 0.055, 0.24);
  },
};
