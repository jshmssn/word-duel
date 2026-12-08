import { getAudioCtx } from "./audio.js";

/**
 * Tiny synthesized "hello" sounds for the sticker friends.
 * Uses the existing opt-in audio engine, so the Sound toggle still rules.
 */
function chirp(ctx, { from, to, duration, type = "sine", volume = 0.1, delay = 0 }) {
  try {
    const start = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  } catch {
    /* Audio is a progressive enhancement. */
  }
}

const CALLS = {
  turtle: [
    { from: 330, to: 470, duration: 0.16, volume: 0.08 },
    { from: 520, to: 620, duration: 0.14, volume: 0.06, delay: 0.1 },
  ],
  octopus: [
    { from: 500, to: 760, duration: 0.18, volume: 0.07 },
    { from: 620, to: 980, duration: 0.16, volume: 0.05, delay: 0.11 },
  ],
  frog: [
    { from: 170, to: 300, duration: 0.11, type: "square", volume: 0.055 },
    { from: 250, to: 150, duration: 0.14, type: "square", volume: 0.05, delay: 0.12 },
    { from: 170, to: 290, duration: 0.1, type: "square", volume: 0.045, delay: 0.28 },
  ],
  seahorse: [
    { from: 880, to: 1320, duration: 0.12, type: "triangle", volume: 0.055 },
    { from: 990, to: 1480, duration: 0.14, type: "triangle", volume: 0.05, delay: 0.09 },
  ],
  crab: [
    { from: 240, to: 190, duration: 0.055, type: "square", volume: 0.05 },
    { from: 210, to: 170, duration: 0.06, type: "square", volume: 0.045, delay: 0.08 },
  ],
  whale: [
    { from: 190, to: 120, duration: 0.52, volume: 0.1 },
    { from: 150, to: 105, duration: 0.4, volume: 0.06, delay: 0.18 },
  ],
  dolphin: [
    { from: 940, to: 1580, duration: 0.17, volume: 0.055 },
    { from: 1180, to: 1860, duration: 0.15, volume: 0.05, delay: 0.1 },
  ],
  jellyfish: [
    { from: 660, to: 520, duration: 0.28, volume: 0.06 },
    { from: 560, to: 700, duration: 0.24, volume: 0.045, delay: 0.16 },
  ],
  puffer: [
    { from: 300, to: 620, duration: 0.1, type: "triangle", volume: 0.06 },
    { from: 420, to: 760, duration: 0.08, type: "triangle", volume: 0.045, delay: 0.09 },
  ],
  clownfish: [
    { from: 700, to: 900, duration: 0.1, type: "triangle", volume: 0.06 },
    { from: 820, to: 700, duration: 0.12, type: "triangle", volume: 0.05, delay: 0.1 },
  ],
  stingray: [
    { from: 420, to: 300, duration: 0.3, volume: 0.06 },
    { from: 340, to: 500, duration: 0.2, volume: 0.045, delay: 0.14 },
  ],
  starfish: [
    { from: 1046, to: 1318, duration: 0.12, type: "triangle", volume: 0.05 },
    { from: 1318, to: 1568, duration: 0.16, type: "triangle", volume: 0.045, delay: 0.1 },
  ],
  shell: [
    { from: 740, to: 420, duration: 0.2, type: "triangle", volume: 0.05 },
  ],
  cloud: [
    { from: 620, to: 880, duration: 0.2, type: "sine", volume: 0.05 },
    { from: 780, to: 1040, duration: 0.16, type: "sine", volume: 0.04, delay: 0.12 },
  ],
};

export function playStickerSound(kind = "turtle") {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const call = CALLS[kind] || CALLS.turtle;
  call.forEach((note) => chirp(ctx, note));
}
