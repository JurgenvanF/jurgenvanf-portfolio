import { useState, useEffect } from "react";

const STORAGE_KEY = "darkMode";

// The saved choice wins, otherwise follow the system preference
function readInitialValue() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === "true";
  } catch {
    // localStorage can be unavailable (private mode, blocked storage)
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function useDarkMode() {
  const [darkMode, setDarkMode] = useState(readInitialValue);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem(STORAGE_KEY, darkMode);
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((value) => !value);

  return [darkMode, toggleDarkMode];
}
