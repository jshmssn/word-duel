/**
 * Cute coastal background music — zero-dependency Web Audio.
 *
 * A soft music-box loop in C major: plucked bells, a warm little bass,
 * ukulele-ish chord stabs and a gentle shaker. Starts only from a tap.
 */

const VOLUME_STORAGE = "gamifyluv:ambience:volume";
const BPM = 112;
const STEPS_PER_BEAT = 4;
const STEPS_PER_BAR = 16;
const BARS = 8;
const TOTAL_STEPS = STEPS_PER_BAR * BARS;
const STEP_SECONDS = 60 / BPM / STEPS_PER_BEAT;

const NOTE = {
  A2: 110,
  F2: 87.31,
  G2: 98,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196,
  A3: 220,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392,
  A4: 440,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
  E6: 1318.51,
};

const PROGRESSION = [
  { bass: ["C3", "G3"], chord: ["C4", "E4", "G4"] },
  { bass: ["A2", "E3"], chord: ["A3", "C4", "E4"] },
  { bass: ["F2", "C3"], chord: ["F3", "A3", "C4"] },
  { bass: ["G2", "D3"], chord: ["G3", "B3", "D4"] },
  { bass: ["C3", "G3"], chord: ["C4", "E4", "G4"] },
  { bass: ["A2", "E3"], chord: ["A3", "C4", "E4"] },
  { bass: ["F2", "C3"], chord: ["F3", "A3", "C4"] },
  { bass: ["G2", "D3"], chord: ["G3", "B3", "D4"] },
];

const MELODY = [
  [[0, "E5", 2], [2, "G5", 2], [4, "A5", 2], [6, "G5", 2], [8, "E5", 2], [10, "D5", 2], [12, "C5", 2]],
  [[0, "A4", 2], [2, "C5", 2], [4, "E5", 2], [6, "D5", 2], [8, "C5", 2], [10, "A4", 2], [12, "B4", 1], [13, "C5", 1]],
  [[0, "F4", 2], [2, "A4", 2], [4, "C5", 2], [6, "A4", 2], [8, "G4", 2], [10, "F4", 2], [12, "A4", 2], [14, "C5", 1]],
  [[0, "G4", 2], [2, "B4", 2], [4, "D5", 2], [6, "B4", 2], [8, "G4", 2], [10, "A4", 2], [12, "B4", 2], [14, "D5", 1]],
  [[0, "E5", 2], [2, "G5", 2], [4, "A5", 2], [6, "G5", 2], [8, "C6", 2], [10, "A5", 2], [12, "G5", 2], [14, "E5", 1]],
  [[0, "A5", 2], [2, "E5", 2], [4, "C5", 2], [6, "D5", 2], [8, "E5", 2], [10, "C5", 2], [12, "A4", 2], [14, "C5", 1]],
  [[0, "F5", 2], [2, "A5", 2], [4, "C6", 2], [6, "A5", 2], [8, "G5", 2], [10, "F5", 2], [12, "A5", 2], [14, "G5", 1]],
  [[0, "G5", 2], [2, "B5", 2], [4, "D6", 2], [6, "B5", 2], [8, "A5", 2], [10, "G5", 2], [12, "D5", 2], [14, "G5", 1]],
];

let context = null;
let master = null;
let moodNodes = [];
let moodTimers = [];
let loopTimer = null;
let currentVolume = readStoredVolume();
let running = false;
let disposed = false;
let stopTimer = null;

function readStoredVolume() {
  try {
    const raw = window.localStorage.getItem(VOLUME_STORAGE);
    if (raw === null) return 0.34;
    const stored = Number(raw);
    return Number.isFinite(stored) ? Math.min(1, Math.max(0, stored)) : 0.34;
  } catch {
    return 0.34;
  }
}

const clamp = (value) => Math.min(1, Math.max(0, value));

function ctxClass() {
  if (typeof window === "undefined") return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

export function isAmbientSupported() {
  return Boolean(ctxClass());
}

export function getAmbientState() {
  return {
    supported: isAmbientSupported(),
    running,
    volume: currentVolume,
  };
}

function remember() {
  try {
    window.localStorage.setItem(VOLUME_STORAGE, String(currentVolume));
  } catch {
    /* Storage is optional. */
  }
}

function ensureContext() {
  const Ctor = ctxClass();
  if (!Ctor) return null;
  if (!context || context.state === "closed") {
    context = new Ctor();
  }
  if (!master || master.context !== context) {
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
  }
  return context;
}

function track(node) {
  moodNodes.push(node);
  return node;
}

function clearTimers() {
  moodTimers.forEach((timer) => clearTimeout(timer));
  moodTimers = [];
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
}

function disconnectMoodNodes(fadeSeconds = 0) {
  const oldNodes = moodNodes;
  moodNodes = [];
  const stopAt = context ? context.currentTime + Math.max(0, fadeSeconds) : 0;
  oldNodes.forEach((node) => {
    try {
      if (node.stop && !node.__stopped) {
        node.__stopped = true;
        if (fadeSeconds > 0) node.stop(stopAt);
        else node.stop();
      }
    } catch {
      /* Already stopped. */
    }
    try {
      node.disconnect();
    } catch {
      /* Already disconnected. */
    }
  });
}

function noiseBuffer(ctx, seconds = 0.2) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * 0.7;
  }
  return buffer;
}

function buildCute() {
  const ctx = ensureContext();
  if (!ctx) return false;

  const bus = track(ctx.createGain());
  bus.gain.value = 0.9;
  bus.connect(master);

  const delay = track(ctx.createDelay(0.7));
  delay.delayTime.value = 0.32;
  const feedback = track(ctx.createGain());
  feedback.gain.value = 0.18;
  const wet = track(ctx.createGain());
  wet.gain.value = 0.16;
  bus.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(master);

  const shakerNoise = noiseBuffer(ctx, 0.2);

  const tone = (frequency, when, duration, options = {}) => {
    const { type = "triangle", gain = 0.03, pan = 0, attack = 0.008, filter = 0 } = options;
    try {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      const panner = ctx.createStereoPanner();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, when);
      panner.pan.value = pan;
      amp.gain.setValueAtTime(0.0001, when);
      amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), when + attack);
      amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      osc.connect(amp);
      let tail = amp;
      let lowpass = null;
      if (filter) {
        lowpass = ctx.createBiquadFilter();
        lowpass.type = "lowpass";
        lowpass.frequency.value = filter;
        amp.connect(lowpass);
        tail = lowpass;
      }
      tail.connect(panner);
      panner.connect(bus);
      osc.start(when);
      osc.stop(when + duration + 0.05);
      osc.onended = () => {
        try {
          osc.disconnect();
          amp.disconnect();
          lowpass?.disconnect();
          panner.disconnect();
        } catch {
          /* Already disconnected. */
        }
      };
    } catch {
      /* Audio is a progressive enhancement. */
    }
  };

  const bell = (name, when, gain = 0.028, pan = 0) => {
    const frequency = NOTE[name];
    if (!frequency) return;
    tone(frequency, when, 0.85, { type: "sine", gain, pan, attack: 0.006 });
    tone(frequency * 2, when, 0.45, { type: "sine", gain: gain * 0.22, pan: pan + 0.06, attack: 0.004 });
  };

  const playBass = (name, when) => {
    const frequency = NOTE[name];
    if (!frequency) return;
    tone(frequency, when, 0.62, { type: "triangle", gain: 0.045, pan: 0, attack: 0.01, filter: 420 });
    tone(frequency, when, 0.5, { type: "sine", gain: 0.022, pan: 0, attack: 0.012 });
  };

  const strum = (notes, when, gain, pan) => {
    notes.forEach((name, index) => {
      const frequency = NOTE[name];
      if (!frequency) return;
      tone(frequency, when + index * 0.012, 0.3, {
        type: "triangle",
        gain,
        pan: pan + (index - 1) * 0.07,
        attack: 0.005,
        filter: 1800,
      });
    });
  };

  const shaker = (when, accent) => {
    try {
      const source = ctx.createBufferSource();
      const highpass = ctx.createBiquadFilter();
      const amp = ctx.createGain();
      source.buffer = shakerNoise;
      highpass.type = "highpass";
      highpass.frequency.value = 5400;
      amp.gain.setValueAtTime(0.0001, when);
      amp.gain.exponentialRampToValueAtTime(accent ? 0.016 : 0.008, when + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
      source.connect(highpass);
      highpass.connect(amp);
      amp.connect(bus);
      source.start(when);
      source.stop(when + 0.07);
      source.onended = () => {
        try {
          source.disconnect();
          highpass.disconnect();
          amp.disconnect();
        } catch {
          /* Already disconnected. */
        }
      };
    } catch {
      /* Audio is a progressive enhancement. */
    }
  };

  const scheduleStep = (step, when) => {
    const bar = Math.floor(step / STEPS_PER_BAR) % BARS;
    const local = step % STEPS_PER_BAR;
    const chord = PROGRESSION[bar];

    if (local === 0) playBass(chord.bass[0], when);
    if (local === 8) playBass(chord.bass[1], when);
    if (local === 4 || local === 12) {
      strum(chord.chord, when, 0.012, local === 4 ? -0.18 : 0.18);
    }
    if (local === 6 || local === 14) {
      strum(chord.chord, when, 0.006, local === 6 ? 0.22 : -0.22);
    }
    if (local % 2 === 0) shaker(when, local % 4 === 2);

    MELODY[bar].forEach(([offset, name, length]) => {
      if (offset !== local) return;
      const swing = local % 4 === 2 ? 0.014 : 0;
      bell(name, when + swing, length === 1 ? 0.021 : 0.028, Math.sin(step * 1.7) * 0.18);
    });
  };

  const hello = [["C5", 0.12], ["E5", 0.28], ["G5", 0.44], ["C6", 0.6]];
  hello.forEach(([name, offset], index) => {
    bell(name, ctx.currentTime + offset, 0.026, index % 2 ? 0.18 : -0.18);
  });

  let nextStepTime = ctx.currentTime + 1;
  let step = 0;
  const tick = () => {
    if (!running || !ctx) return;
    while (nextStepTime < ctx.currentTime + 0.7) {
      scheduleStep(step, nextStepTime);
      nextStepTime += STEP_SECONDS;
      step = (step + 1) % TOTAL_STEPS;
    }
    loopTimer = setTimeout(tick, 120);
  };
  tick();
  return true;
}

function playFarewell(ctx) {
  if (!master) return;
  [["G5", 0, 0.022], ["E5", 0.12, 0.02], ["C5", 0.24, 0.018]].forEach(([name, offset, gain]) => {
    try {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      const when = ctx.currentTime + offset;
      osc.type = "sine";
      osc.frequency.value = NOTE[name];
      amp.gain.setValueAtTime(0.0001, when);
      amp.gain.exponentialRampToValueAtTime(gain, when + 0.01);
      amp.gain.exponentialRampToValueAtTime(0.0001, when + 0.75);
      osc.connect(amp);
      amp.connect(master);
      osc.start(when);
      osc.stop(when + 0.8);
      osc.onended = () => {
        try {
          osc.disconnect();
          amp.disconnect();
        } catch {
          /* Already disconnected. */
        }
      };
    } catch {
      /* Audio is optional. */
    }
  });
}

export async function startAmbient(volume = currentVolume) {
  if (disposed) disposed = false;
  const ctx = ensureContext();
  if (!ctx) return { ok: false, reason: "unsupported" };
  try {
    if (ctx.state === "suspended") await ctx.resume();
    currentVolume = clamp(volume);
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
    running = true;
    clearTimers();
    disconnectMoodNodes(0);
    buildCute();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(currentVolume, ctx.currentTime, 0.55);
    remember();
    return { ok: true };
  } catch {
    running = false;
    return { ok: false, reason: "blocked" };
  }
}

export function setAmbientVolume(volume) {
  currentVolume = clamp(volume);
  remember();
  if (running && master && context) {
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(currentVolume, context.currentTime, 0.18);
  }
}

export function stopAmbient() {
  running = false;
  clearTimers();
  if (!context || !master) return;
  const ctx = context;
  playFarewell(ctx);
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
  if (stopTimer) clearTimeout(stopTimer);
  stopTimer = setTimeout(() => {
    disconnectMoodNodes(0);
    if (context && !running && context.state === "running") {
      context.suspend().catch(() => {});
    }
    stopTimer = null;
  }, 900);
}

export function disposeAmbient() {
  stopAmbient();
  disposed = true;
  const ctx = context;
  const gain = master;
  context = null;
  master = null;
  moodNodes = [];
  if (loopTimer) {
    clearTimeout(loopTimer);
    loopTimer = null;
  }
  moodTimers.forEach((timer) => clearTimeout(timer));
  moodTimers = [];
  if (stopTimer) {
    clearTimeout(stopTimer);
    stopTimer = null;
  }
  try {
    gain?.disconnect();
  } catch {
    /* Already disconnected. */
  }
  if (ctx && ctx.state !== "closed") {
    setTimeout(() => {
      try {
        ctx.close();
      } catch {
        /* Already closed. */
      }
    }, 950);
  }
}
