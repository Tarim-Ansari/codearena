import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  DEMO_QUESTIONS,
  DEMO_ACHIEVEMENTS_CATALOG,
  BASE_DEMO_LEADERBOARD,
} from '../data/demo/demoQuestions.js';

const DemoContext = createContext(null);

const DEMO_STORAGE_KEY = 'codearena_isolated_demo_v1';

const XP_PER_LEVEL = 30;

function computeLevelInfo(xp) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const nextLevelXp = level * XP_PER_LEVEL;
  const currentLevelFloor = (level - 1) * XP_PER_LEVEL;
  return { level, nextLevelXp, currentLevelFloor };
}

function getInitialDemoState() {
  return {
    student: {
      id: 'DEMO-STU-001',
      handle: 'DemoChallenger',
      name: 'Guest Challenger (Demo)',
      department: 'Computer Science',
      avatar: 'hero',
    },
    xp: 0,
    streak: 0,
    lastActiveDay: null,
    solvedIds: [],
    unlockedAchievements: [],
    submissions: [],
    codeCache: {},
  };
}

function loadDemoState() {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return getInitialDemoState();
    const parsed = JSON.parse(raw);
    return {
      ...getInitialDemoState(),
      ...parsed,
      student: { ...getInitialDemoState().student, ...(parsed.student || {}) },
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      codeCache: parsed.codeCache && typeof parsed.codeCache === 'object' ? parsed.codeCache : {},
    };
  } catch {
    return getInitialDemoState();
  }
}

export function DemoProvider({ children }) {
  const [state, setState] = useState(() => loadDemoState());

  // Persist isolated demo state to localStorage cleanly
  useEffect(() => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const levelInfo = useMemo(() => computeLevelInfo(state.xp), [state.xp]);

  // Dynamically rank DemoChallenger against sample campus leaderboard peers
  const leaderboard = useMemo(() => {
    const currentEntry = {
      id: state.student.id,
      handle: state.student.handle,
      department: state.student.department,
      level: levelInfo.level,
      problemsSolved: state.solvedIds.length,
      xp: state.xp,
      avatar: state.student.avatar,
      isCurrent: true,
    };

    const merged = [...BASE_DEMO_LEADERBOARD, currentEntry].sort((a, b) => {
      if (b.xp !== a.xp) return b.xp - a.xp;
      if (b.problemsSolved !== a.problemsSolved) return b.problemsSolved - a.problemsSolved;
      if (a.isCurrent && !b.isCurrent) return -1;
      if (!a.isCurrent && b.isCurrent) return 1;
      return a.handle.localeCompare(b.handle);
    });

    return merged.map((entry, idx) => ({
      ...entry,
      rank: idx + 1,
    }));
  }, [state.student, state.xp, state.solvedIds.length, levelInfo.level]);

  const currentRank = useMemo(() => {
    return leaderboard.find((r) => r.isCurrent)?.rank || leaderboard.length;
  }, [leaderboard]);

  const updateCachedCode = useCallback((questionId, language, code) => {
    const key = `${questionId}_${language}`;
    setState((prev) => ({
      ...prev,
      codeCache: {
        ...prev.codeCache,
        [key]: code,
      },
    }));
  }, []);

  /**
   * Records a Demo SUBMIT result, awards Demo XP idempotently (no duplicate XP),
   * updates Demo Streak and unlocks Demo Achievements.
   */
  const recordDemoSubmission = useCallback(
    (result, sourceCode) => {
      const question = DEMO_QUESTIONS.find((q) => q.id === result.questionId);
      const difficultyXp =
        question?.xp ??
        (question?.difficulty === 'HARD' ? 40 : question?.difficulty === 'MEDIUM' ? 20 : 10);

      const isAccepted = result.verdict === 'ACCEPTED';
      const alreadySolved = state.solvedIds.includes(result.questionId);
      const xpAwarded = isAccepted && !alreadySolved ? difficultyXp : 0;
      const nextXp = state.xp + xpAwarded;

      const prevLevel = computeLevelInfo(state.xp).level;
      const nextLevel = computeLevelInfo(nextXp).level;
      const leveledUp = nextLevel > prevLevel;

      const nextSolvedIds =
        isAccepted && !alreadySolved ? [...state.solvedIds, result.questionId] : state.solvedIds;

      const todayStr = new Date().toISOString().slice(0, 10);
      let nextStreak = state.streak;
      if (isAccepted && state.lastActiveDay !== todayStr) {
        nextStreak = state.streak + 1;
      }

      const unlockedSet = new Set(state.unlockedAchievements);
      const newlyUnlocked = [];
      const maybeUnlock = (achId) => {
        if (!unlockedSet.has(achId)) {
          unlockedSet.add(achId);
          const catalogItem = DEMO_ACHIEVEMENTS_CATALOG.find((a) => a.id === achId);
          if (catalogItem) newlyUnlocked.push(catalogItem);
        }
      };

      if (isAccepted && nextSolvedIds.length >= 1) maybeUnlock('first-solve');
      if (isAccepted && nextStreak >= 1) maybeUnlock('streak-spark');
      if (isAccepted && nextSolvedIds.length >= 2) maybeUnlock('array-apprentice');
      if (isAccepted && question?.difficulty === 'HARD') maybeUnlock('hard-boss');

      const submissionEntry = {
        id: result.id,
        questionId: result.questionId,
        questionTitle: result.questionTitle || question?.title || result.questionId,
        language: result.language,
        sourceCode,
        verdict: result.verdict,
        passedCount: result.passedCount,
        totalCount: result.totalCount,
        runtimeMs: result.runtimeMs,
        memoryMb: result.memoryMb,
        xpAwarded,
        createdAt: result.createdAt,
      };

      setState((prev) => ({
        ...prev,
        xp: prev.xp + (isAccepted && !prev.solvedIds.includes(result.questionId) ? difficultyXp : 0),
        streak:
          isAccepted && prev.lastActiveDay !== todayStr ? prev.streak + 1 : prev.streak,
        lastActiveDay: isAccepted && prev.lastActiveDay !== todayStr ? todayStr : prev.lastActiveDay,
        solvedIds:
          isAccepted && !prev.solvedIds.includes(result.questionId)
            ? [...prev.solvedIds, result.questionId]
            : prev.solvedIds,
        unlockedAchievements: Array.from(unlockedSet),
        submissions: [submissionEntry, ...prev.submissions].slice(0, 30),
      }));

      return {
        xpAwarded,
        alreadySolved: isAccepted && alreadySolved,
        newlyUnlocked,
        leveledUp,
      };
    },
    [state]
  );

  const updateDemoProfile = useCallback(({ name, handle, avatar }) => {
    setState((prev) => ({
      ...prev,
      student: {
        ...prev.student,
        name: name?.trim() || prev.student.name,
        handle: handle?.trim() || prev.student.handle,
        avatar: avatar || prev.student.avatar,
      },
    }));
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = getInitialDemoState();
    setState(fresh);
    try {
      localStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const accuracy = useMemo(() => {
    if (state.submissions.length === 0) return 0;
    const accepted = state.submissions.filter((s) => s.verdict === 'ACCEPTED').length;
    return Math.round((accepted / state.submissions.length) * 100);
  }, [state.submissions]);

  const value = {
    student: {
      ...state.student,
      totalXp: state.xp,
      level: levelInfo.level,
      nextLevelXp: levelInfo.nextLevelXp,
      currentLevelFloor: levelInfo.currentLevelFloor,
      streak: state.streak,
      problemsSolved: state.solvedIds.length,
      globalRank: currentRank,
      accuracy,
    },
    solvedIds: state.solvedIds,
    unlockedAchievements: state.unlockedAchievements,
    submissions: state.submissions,
    codeCache: state.codeCache,
    leaderboard,
    currentRank,
    updateCachedCode,
    recordDemoSubmission,
    updateDemoProfile,
    resetDemo,
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return ctx;
}
