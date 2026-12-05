import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

/**
 * State'i LocalStorage ile senkronize eder; aynı sekmede ve diğer sekmelerdeki
 * güncellemeleri de takip eder.
 * @template T
 * @param {string} key
 * @param {T | (() => T)} initialValue
 * @returns {[T, (value: T | ((previous: T) => T)) => void, () => void]}
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initialValue === 'function' ? initialValue() : initialValue;
    return readStorage(key, fallback);
  });

  const setAndPersist = useCallback((nextValue) => {
    setValue((previous) => typeof nextValue === 'function' ? nextValue(previous) : nextValue);
  }, []);

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const reset = useCallback(() => {
    setValue(typeof initialValue === 'function' ? initialValue() : initialValue);
  }, [initialValue]);

  useEffect(() => {
    const syncFromStorage = (event) => {
      if (event.key === key && event.newValue !== null) {
        try { setValue(JSON.parse(event.newValue)); } catch { /* Bozuk dış veri yok sayılır. */ }
      }
      if (event.key === key && event.newValue === null) {
        setValue(typeof initialValue === 'function' ? initialValue() : initialValue);
      }
    };
    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, [initialValue, key]);

  return [value, setAndPersist, reset];
}
