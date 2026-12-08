/**
 * Cozy coastal ambience — zero-dependency Web Audio.
 *
 * Design notes:
 * - The AudioContext is created only from a user gesture.
 * - Every level change uses setTargetAtTime/ramps, so there are no clicks.
 * - Ocean is filtered brown noise with two slow LFOs (waves).
 * - Chimes are soft pentatonic notes through a simple feedback delay.
 * - Bubbles are a quiet filtered bed with gentle pitch-bent blips.
 * - stop/dispose clear all timers and disconnect nodes.
 */

const MOOD_STORAGE = "gamifyluv:ambience:mood";
const VOLUME_STORAGE = "gamifyluv:ambience:volume";
const MOODS = ["ocean", "chimes", "bubbles"];

function readStoredMood() {
  try {
    const stored = window.localStorage.getItem(MOOD_STORAGE);
    return MOODS.includes(stored) ? stored : "ocean";
  } catch {
    return "ocean";
  }
}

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

let context = null;
let master = null;
let moodNodes = [];
let moodTimers = [];
let currentMood = readStoredMood();
let currentVolume = readStoredVolume();
let running = false;
let disposed = false;
let switchTimer = null;
let stopTimer = null;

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
    mood: currentMood,
    volume: currentVolume,
  };
}

function remember() {
  try {
    window.localStorage.setItem(MOOD_STORAGE, currentMood);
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
  if (switchTimer) {
    clearTimeout(switchTimer);
    switchTimer = null;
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

function noiseBuffer(ctx, seconds = 4) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + white * 0.08) / 1.04;
    data[i] = Math.max(-1, Math.min(1, last * 3.2));
  }
  return buffer;
}

function playChime(ctx, frequency, when, volume = 0.075, duration = 1.8) {
  try {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, when);
    panner.pan.value = Math.random() * 1.1 - 0.55;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(volume, when + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
    oscillator.connect(gain);
    gain.connect(panner);
    panner.connect(master);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.04);
    track(oscillator);
    track(gain);
    track(panner);
  } catch {
    /* Audio is a progressive enhancement. */
  }
}

function buildOcean(ctx) {
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(ctx, 5);
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 460;
  filter.Q.value = 0.7;

  const wash = ctx.createGain();
  wash.gain.value = 0.32;

  const waveLfo = ctx.createOscillator();
  waveLfo.type = "sine";
  waveLfo.frequency.value = 0.075;
  const waveDepth = ctx.createGain();
  waveDepth.gain.value = 260;
  waveLfo.connect(waveDepth);
  waveDepth.connect(filter.frequency);

  const swellLfo = ctx.createOscillator();
  swellLfo.type = "sine";
  swellLfo.frequency.value = 0.11;
  const swellDepth = ctx.createGain();
  swellDepth.gain.value = 0.13;
  swellLfo.connect(swellDepth);
  swellDepth.connect(wash.gain);

  source.connect(filter);
  filter.connect(wash);
  wash.connect(master);

  source.start();
  waveLfo.start();
  swellLfo.start();
  [source, filter, wash, waveLfo, waveDepth, swellLfo, swellDepth].forEach(track);
}

function buildChimes(ctx) {
  const bus = ctx.createGain();
  bus.gain.value = 0.9;
  const delay = ctx.createDelay(1.6);
  delay.delayTime.value = 0.44;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.25;
  const wet = ctx.createGain();
  wet.gain.value = 0.22;
  bus.connect(master);
  bus.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(master);
  [bus, delay, feedback, wet].forEach(track);

  const notes = [392, 440, 523.25, 587.33, 659.25, 783.99, 880];
  const schedule = () => {
    if (!running || !ctx) return;
    const now = ctx.currentTime;
    const count = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i += 1) {
      playChime(ctx, notes[Math.floor(Math.random() * notes.length)], now + 0.08 + i * 0.42);
    }
    const next = 2800 + Math.random() * 3200;
    moodTimers.push(setTimeout(schedule, next));
  };
  moodTimers.push(setTimeout(schedule, 350));
}

function buildBubbles(ctx) {
  const bed = ctx.createBufferSource();
  bed.buffer = noiseBuffer(ctx, 4);
  bed.loop = true;
  const bedFilter = ctx.createBiquadFilter();
  bedFilter.type = "bandpass";
  bedFilter.frequency.value = 900;
  bedFilter.Q.value = 0.8;
  const bedGain = ctx.createGain();
  bedGain.gain.value = 0.025;
  bed.connect(bedFilter);
  bedFilter.connect(bedGain);
  bedGain.connect(master);
  bed.start();
  [bed, bedFilter, bedGain].forEach(track);

  const schedule = () => {
    if (!running || !ctx) return;
    const now = ctx.currentTime + 0.05;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();
    const start = 220 + Math.random() * 320;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(start, now);
    oscillator.frequency.exponentialRampToValueAtTime(start * 1.9, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    panner.pan.value = Math.random() * 1.2 - 0.6;
    oscillator.connect(gain);
    gain.connect(panner);
    panner.connect(master);
    oscillator.start(now);
    oscillator.stop(now + 0.18);
    track(oscillator);
    track(gain);
    track(panner);
    moodTimers.push(setTimeout(schedule, 1200 + Math.random() * 2100));
  };
  moodTimers.push(setTimeout(schedule, 250));
}

function buildMood(mood) {
  const ctx = ensureContext();
  if (!ctx) return false;
  currentMood = MOODS.includes(mood) ? mood : "ocean";
  if (currentMood === "chimes") buildChimes(ctx);
  else if (currentMood === "bubbles") buildBubbles(ctx);
  else buildOcean(ctx);
  return true;
}

export async function startAmbient(mood = currentMood, volume = currentVolume) {
  if (disposed) disposed = false;
  const ctx = ensureContext();
  if (!ctx) return { ok: false, reason: "unsupported" };
  try {
    if (ctx.state === "suspended") await ctx.resume();
    currentMood = MOODS.includes(mood) ? mood : "ocean";
    currentVolume = clamp(volume);
    const wasStopping = Boolean(stopTimer);
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
    if (wasStopping) {
      disconnectMoodNodes(0);
    }
    if (!running) {
      running = true;
      clearTimers();
      buildMood(currentMood);
    } else {
      // Restart the active mood cleanly when called again.
      clearTimers();
      disconnectMoodNodes(0.2);
      buildMood(currentMood);
    }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(currentVolume, ctx.currentTime, 0.55);
    remember();
    return { ok: true };
  } catch {
    running = false;
    return { ok: false, reason: "blocked" };
  }
}

export function setAmbientMood(mood) {
  if (!MOODS.includes(mood)) return;
  currentMood = mood;
  remember();
  if (!running || !context) return;
  clearTimers();
  if (switchTimer) clearTimeout(switchTimer);
  const ctx = context;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18);
  switchTimer = setTimeout(() => {
    if (!running || !context) return;
    disconnectMoodNodes(0);
    buildMood(currentMood);
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(currentVolume, context.currentTime, 0.45);
    switchTimer = null;
  }, 320);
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
  if (!context || !master) {
    running = false;
    return;
  }
  running = false;
  clearTimers();
  if (switchTimer) {
    clearTimeout(switchTimer);
    switchTimer = null;
  }
  const ctx = context;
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
  moodTimers = [];
  if (switchTimer) {
    clearTimeout(switchTimer);
    switchTimer = null;
  }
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

export const AMBIENT_MOODS = [
  { id: "ocean", label: "Ocean", hint: "Slow waves" },
  { id: "chimes", label: "Chimes", hint: "Warm bells" },
  { id: "bubbles", label: "Bubbles", hint: "Tiny pops" },
];
