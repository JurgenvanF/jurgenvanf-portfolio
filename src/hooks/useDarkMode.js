import { useState, useEffect } from "react";

const STORAGE_KEY = "darkMode";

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

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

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
