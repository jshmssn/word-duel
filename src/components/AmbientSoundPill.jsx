import { useEffect, useId, useRef, useState } from "react";
import {
  disposeAmbient,
  getAmbientState,
  isAmbientSupported,
  setAmbientVolume,
  startAmbient,
  stopAmbient,
} from "../ambientAudio.js";

function MusicNoteIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 17.2V6.7l9-2.1v10.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="6.6" cy="18" rx="3.1" ry="2.4" fill="currentColor" />
      <ellipse cx="15.6" cy="16.2" rx="3.1" ry="2.4" fill="currentColor" />
      <path d="M9 6.7l9-2.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function AmbientSoundPill() {
  const initial = getAmbientState();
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
    const result = await startAmbient(volume);
    setStarting(false);
    if (result.ok) {
      setEnabled(true);
      setOpen(true);
    } else {
      setEnabled(false);
      setOpen(true);
      setError(
        result.reason === "unsupported"
          ? "This browser can’t play the cute music."
          : "Audio was blocked. Tap the pill again to start.",
      );
    }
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
        aria-label={enabled ? "Pause cute background music" : "Play cute background music"}
        aria-pressed={enabled}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        title={enabled ? "Pause cute background music" : "Play cute background music"}
        data-ambient-state={enabled ? "playing" : "paused"}
      >
        <span className="ambient-pill-art" aria-hidden="true">
          <MusicNoteIcon />
        </span>
        <span className="ambient-pill-label">{enabled ? "Tune on" : "Tune"}</span>
        <span className="ambient-pill-wave" aria-hidden="true">
          <i /><i /><i />
        </span>
      </button>

      {open && (
        <section
          className="ambient-panel"
          id={panelId}
          role="dialog"
          aria-label="Cute background music settings"
        >
          <div className="ambient-panel-head">
            <div>
              <span className="ambient-panel-kicker">CUTE SOUNDS</span>
              <h3>A tiny happy loop.</h3>
            </div>
            <span className={`ambient-status ${enabled ? "is-playing" : ""}`} role="status" aria-live="polite">
              <span className="ambient-status-dot" />
              {starting ? "Starting…" : enabled ? "Playing" : "Paused"}
            </span>
          </div>

          <div className="ambient-fixed">
            <span className="ambient-fixed-art" aria-hidden="true">
              <MusicNoteIcon />
            </span>
            <span className="ambient-fixed-copy">
              <strong>Cute beat</strong>
              <small>Music box · soft plucks · happy shaker</small>
            </span>
            <span className="ambient-fixed-tag">ONE MIX</span>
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
              aria-label="Cute music volume"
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
            A fixed little tune. Starts only when you tap, and fades out cleanly when you pause.
          </p>
        </section>
      )}
    </div>
  );
}
