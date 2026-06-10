import { useState, useCallback } from "react";

const STORAGE_KEY = "bts_elec_progress_v2";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  const toggle = useCallback((matiereId, chapitreId) => {
    setProgress((prev) => {
      const key = `${matiereId}/${chapitreId}`;
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isDone = useCallback(
    (matiereId, chapitreId) => !!progress[`${matiereId}/${chapitreId}`],
    [progress]
  );

  const getStats = useCallback(
    (matiereId, chapitres) => {
      const done = chapitres.filter((ch) => progress[`${matiereId}/${ch.id}`]).length;
      return {
        done,
        total: chapitres.length,
        pct: chapitres.length ? Math.round((done / chapitres.length) * 100) : 0,
      };
    },
    [progress]
  );

  const totalDone = Object.keys(progress).length;

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress({});
  }, []);

  return { progress, toggle, isDone, getStats, totalDone, resetAll };
}
