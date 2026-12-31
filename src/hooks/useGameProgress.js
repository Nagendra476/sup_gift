import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'how-well-love-2027-v2';

const DEFAULT_STATE = {
  unlockedLevel: 1,
  completedLevels: [],
  currentLevel: 1,
  solvedPuzzles: [],
  heartsEarned: 0,
  muted: false,
};

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedLevels: Array.isArray(parsed.completedLevels) ? parsed.completedLevels : [],
      solvedPuzzles: Array.isArray(parsed.solvedPuzzles) ? parsed.solvedPuzzles : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const completeLevel = useCallback((levelId) => {
    setProgress((prev) => {
      const completed = prev.completedLevels.includes(levelId)
        ? prev.completedLevels
        : [...prev.completedLevels, levelId].sort((a, b) => a - b);
      const nextUnlock = Math.min(9, Math.max(prev.unlockedLevel, levelId + 1));
      return {
        ...prev,
        completedLevels: completed,
        unlockedLevel: nextUnlock,
      };
    });
  }, []);

  const goToLevel = useCallback((levelId) => {
    setProgress((prev) => {
      if (levelId > prev.unlockedLevel) return prev;
      return { ...prev, currentLevel: levelId };
    });
  }, []);

  const recordPuzzleSolved = useCallback((puzzleId) => {
    setProgress((prev) => {
      if (prev.solvedPuzzles.includes(puzzleId)) return prev;
      return {
        ...prev,
        solvedPuzzles: [...prev.solvedPuzzles, puzzleId],
        heartsEarned: prev.heartsEarned + 1,
      };
    });
  }, []);

  const addHeart = useCallback(() => {
    setProgress((prev) => ({ ...prev, heartsEarned: prev.heartsEarned + 1 }));
  }, []);

  const setMuted = useCallback((muted) => {
    setProgress((prev) => ({ ...prev, muted }));
  }, []);

  const resetAdventure = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_STATE,
      muted: prev.muted,
    }));
  }, []);

  return {
    progress,
    completeLevel,
    goToLevel,
    recordPuzzleSolved,
    addHeart,
    setMuted,
    resetAdventure,
  };
}
