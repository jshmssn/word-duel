import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { playTone } from "../audio.js";

const STORAGE_KEY = "gamifyluv:theme";

function readTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* Storage is optional. */
    }
  }, [theme]);

  const dark = theme === "dark";

  const toggle = (event) => {
    const next = dark ? "light" : "dark";
    playTone(dark ? 660 : 440, "sine", 0.07, 0.05);

    const root = document.documentElement;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius =
      Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      ) + 10;

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${radius}px`);

    const commit = () => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* Storage is optional. */
      }
      setTheme(next);
    };

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduceMotion || typeof document.startViewTransition !== "function") {
      commit();
      return;
    }

    try {
      const transition = document.startViewTransition(() => {
        flushSync(commit);
      });
      transition.finished.catch(() => {});
    } catch {
      commit();
    }
  };

  return (
    <button
      className={`nav-action theme-toggle ${dark ? "is-dark" : ""}`}
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {dark ? (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4.4" stroke="currentColor" strokeWidth="1.9" />
            <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <path d="M20.2 14.4A8.5 8.5 0 0 1 9.6 3.8 8.6 8.6 0 1 0 20.2 14.4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span>{dark ? "Day" : "Night"}</span>
    </button>
  );
}
