import { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "picksathi_saved_finds";
const EVENT_NAME = "picksathi:saved-change";

function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useSaved() {
  const [savedSlugs, setSavedSlugs] = useState(() => readSaved());

  useEffect(() => {
    const sync = () => setSavedSlugs(readSaved());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleSave = useCallback((slug) => {
    if (!slug) return;
    const current = readSaved();
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [slug, ...current];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSavedSlugs(next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  const isSaved = useCallback(
    (slug) => savedSlugs.includes(slug),
    [savedSlugs]
  );

  const clearSaved = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSavedSlugs([]);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { savedSlugs, toggleSave, isSaved, clearSaved };
}
