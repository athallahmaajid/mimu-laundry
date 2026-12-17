import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored === null) return initialValue;

      const parsed = JSON.parse(stored);
      if (Array.isArray(initialValue) && !Array.isArray(parsed)) {
        throw new Error(`Stored value for "${key}" is not a list.`);
      }
      return parsed;
    } catch (error) {
      console.warn(`Could not read "${key}" from localStorage; using defaults.`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Could not save "${key}" to localStorage.`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
