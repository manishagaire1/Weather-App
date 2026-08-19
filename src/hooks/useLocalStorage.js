import { useState, useEffect } from "react";

/**
 * Behaves like useState, but persists the value to localStorage under `key`
 * and rehydrates from it on mount. Used for theme, unit, recent searches,
 * and favorites so they survive page reloads. Like useState, `initialValue`
 * may be a plain value or a lazy initializer function.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored);
    } catch {
      // Fall through to the initial value below.
    }
    return initialValue instanceof Function ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be full or unavailable (e.g. private browsing) — safe to ignore.
    }
  }, [key, value]);

  return [value, setValue];
}
