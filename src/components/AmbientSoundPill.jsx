import { useEffect, useId, useRef, useState } from "react";
import {
  AMBIENT_MOODS,
  disposeAmbient,
  getAmbientState,
  isAmbientSupported,
  setAmbientMood,
  setAmbientVolume,
  startAmbient,
  stopAmbient,
} from "../ambientAudio.js";
import { TurtleSticker } from "./Stickers.jsx";

function WaveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 8.2c3-2.8 6-2.8 9 0s6 2.8 9 0M3 13c3-2.8 6-2.8 9 0s6 2.8 9 0M3 17.8c3-2.8 6-2.8 9 0s6 2.8 9 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export default function AmbientSoundPill() {
  const initial = getAmbientState();
  const [mood, setMood] = useState(initial.mood);
  const [volume, setVolume] = useState(initial.volume);
  const [enabled, setEnabled] = useState(false);
  const [starting, setStarting] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const rootRef = useRef(null);
  const pillRef = useRef(null);
  const panelId = useId();

  const supported = isAmbientSupported();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        pillRef.current?.focus({ preventScroll: true });
        event.stopPropagation();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => disposeAmbient(), []);

  const toggle = async () => {
    if (starting) return;
    if (enabled) {
      stopAmbient();
      setEnabled(false);
      setError("");
      setOpen(false);
      return;
    }
    setStarting(true);
    setError("");
    const result = await startAmbient(mood, volume);
    setStarting(false);
    if (result.ok) {
      setEnabled(true);
      setOpen(true);
    } else {
      setEnabled(false);
      setOpen(true);
      setError(
        result.reason === "unsupported"
          ? "This browser can’t play ambience."
          : "Audio was blocked. Tap the pill again to start.",
      );
    }
  };

  const chooseMood = (nextMood) => {
    setMood(nextMood);
    setAmbientMood(nextMood);
    setError("");
  };

  const changeVolume = (nextVolume) => {
    setVolume(nextVolume);
    setAmbientVolume(nextVolume);
  };

  return (
    <div className="ambient-wrap" ref={rootRef}>
      <button
        ref={pillRef}
        className={`nav-action ambient-pill ${enabled ? "is-playing" : ""}`}
        type="button"
        onClick={toggle}
        aria-label={enabled ? "Pause cozy ambience" : "Play cozy ambience"}
        aria-pressed={enabled}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        title={enabled ? "Pause cozy ambience" : "Play cozy ambience"}
        data-ambient-state={enabled ? "playing" : "paused"}
      >
        <span className="ambient-pill-art" aria-hidden="true">
          {enabled ? <TurtleSticker className="ambient-pill-turtle" /> : <WaveIcon />}
        </span>
        <span className="ambient-pill-label">{enabled ? "Cozy on" : "Cozy"}</span>
        <span className="ambient-pill-wave" aria-hidden="true">
          <i /><i /><i />
        </span>
      </button>

      {open && (
        <section
          className="ambient-panel"
          id={panelId}
          role="dialog"
          aria-label="Cozy ambience settings"
        >
          <div className="ambient-panel-head">
            <div>
              <span className="ambient-panel-kicker">COZY SOUND</span>
              <h3>Little ocean, big calm.</h3>
            </div>
            <span className={`ambient-status ${enabled ? "is-playing" : ""}`} role="status" aria-live="polite">
              <span className="ambient-status-dot" />
              {starting ? "Starting…" : enabled ? "Playing" : "Paused"}
            </span>
          </div>

          <div className="ambient-moods" role="group" aria-label="Ambience mood">
            {AMBIENT_MOODS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`ambient-mood ${mood === option.id ? "is-active" : ""}`}
                aria-pressed={mood === option.id}
                onClick={() => chooseMood(option.id)}
              >
                <span>{option.label}</span>
                <small>{option.hint}</small>
              </button>
            ))}
          </div>

          <label className="ambient-volume">
            <span>
              Volume
              <strong>{Math.round(volume * 100)}%</strong>
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => changeVolume(Number(event.target.value))}
              aria-label="Ambience volume"
            />
          </label>

          {!supported && (
            <p className="ambient-error" role="alert">
              Web Audio isn’t available here, but the rest of the game works fine.
            </p>
          )}
          {error && supported && (
            <p className="ambient-error" role="alert">
              {error}
            </p>
          )}
          <p className="ambient-hint">
            Starts only when you tap. Pauses cleanly when you tap again.
          </p>
        </section>
      )}
    </div>
  );
}
