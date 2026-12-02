import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "darkMode";

// How long the fade between light and dark lasts, in ms (see index.css)
const FADE_MS = 600;

function readSavedChoice() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === "true";
  } catch {
    // localStorage can be unavailable (private mode, blocked storage)
  }
  return null;
}

// The saved choice wins, otherwise follow the system preference
export default function useDarkMode() {
  const [darkMode, setDarkMode] = useState(
    () => readSavedChoice() ?? window.matchMedia("(prefers-color-scheme: dark)").matches,
  );

  const isFirstRun = useRef(true);
  const fadeTimer = useRef(null);

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => root.classList.toggle("dark", darkMode);

    // The first render must not animate
    if (isFirstRun.current) {
      isFirstRun.current = false;
      applyTheme();
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      applyTheme();
    } else if (document.startViewTransition) {
      // The browser cross-fades one picture of the old page into one of the
      // new page, so text and background change at exactly the same speed,
      // also on a phone. See ::view-transition-* in index.css.
      document.startViewTransition(applyTheme);
    } else {
      // Older browsers: fade every color on its own for a moment
      root.classList.add("theme-fading");
      clearTimeout(fadeTimer.current);
      fadeTimer.current = setTimeout(
        () => root.classList.remove("theme-fading"),
        FADE_MS,
      );
      applyTheme();
    }
  }, [darkMode]);

  useEffect(() => () => clearTimeout(fadeTimer.current), []);

  // Follow the system while the visitor has not chosen
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (readSavedChoice() === null) setDarkMode(e.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((value) => {
      const next = !value;
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return [darkMode, toggleDarkMode];
}
