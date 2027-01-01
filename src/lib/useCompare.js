import { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "picksathi_compare_items";
const EVENT_NAME = "picksathi:compare-change";
const MAX_COMPARE = 3;

function readCompare() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

export function useCompare() {
  const [compareSlugs, setCompareSlugs] = useState(() => readCompare());

  useEffect(() => {
    const sync = () => setCompareSlugs(readCompare());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleCompare = useCallback((slug) => {
    if (!slug) return { added: false, limitReached: false };
    const current = readCompare();

    if (current.includes(slug)) {
      const next = current.filter((item) => item !== slug);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setCompareSlugs(next);
      window.dispatchEvent(new Event(EVENT_NAME));
      return { added: false, limitReached: false };
    }

    if (current.length >= MAX_COMPARE) {
      return { added: false, limitReached: true };
    }

    const next = [...current, slug];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setCompareSlugs(next);
    window.dispatchEvent(new Event(EVENT_NAME));
    return { added: true, limitReached: false };
  }, []);

  const removeCompare = useCallback((slug) => {
    const current = readCompare();
    const next = current.filter((item) => item !== slug);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setCompareSlugs(next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  const isCompared = useCallback(
    (slug) => compareSlugs.includes(slug),
    [compareSlugs]
  );

  const clearCompare = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setCompareSlugs([]);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return {
    compareSlugs,
    maxCompare: MAX_COMPARE,
    isFull: compareSlugs.length >= MAX_COMPARE,
    toggleCompare,
    removeCompare,
    isCompared,
    clearCompare,
  };
}
