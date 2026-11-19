import { createContext, useContext, useState, useEffect } from 'react';
import { getStudentStats } from '../services/coding/codingService';

const StudentContext = createContext(null);

const DEFAULT_STUDENT = {
  id: 'STU-2026-042',
  handle: 'DevNinja',
  name: 'Tarim Ansari',
  level: 12,
  totalXp: 2450,
  nextLevelXp: 3000,
  gems: 128,
  hearts: 5,
  streak: 7,
  accuracy: 92,
  globalRank: 7,
  problemsSolved: 87,
  avatar: 'hero',
};

const INITIAL_REWARDS = [
  {
    id: 'stationery',
    title: 'Stationery Kit',
    desc: 'Notebook, pen, pencil and more',
    points: 500,
    stock: 12,
  },
  {
    id: 'snack',
    title: 'Snack Pack',
    desc: 'Chips, chocolate and a snack treat',
    points: 300,
    stock: 20,
  },
  {
    id: 'stickers',
    title: 'CodeArena Sticker Pack',
    desc: 'Exclusive CodeArena stickers',
    points: 200,
    stock: 30,
  },
  {
    id: 'merch',
    title: 'College Merchandise',
    desc: 'CodeArena hoodie or mug',
    points: 1500,
    stock: 5,
  },
];

const INITIAL_REDEMPTIONS = [
  {
    id: 'red-001',
    title: 'Sticker Pack',
    date: '20 Jun 2026',
    status: 'Collected',
    points: 200,
  },
  {
    id: 'red-002',
    title: 'Stationery Kit',
    date: '19 Jun 2026',
    status: 'Pending',
    points: 500,
  },
];

export function StudentProvider({ children }) {
  const [student, setStudent] = useState(DEFAULT_STUDENT);
  const [isAdmin, setIsAdmin] = useState(false);
  const [availablePoints, setAvailablePoints] = useState(2450);
  const [rewards, setRewards] = useState(INITIAL_REWARDS);
  const [redemptions, setRedemptions] = useState(INITIAL_REDEMPTIONS);
  const [solvedIds, setSolvedIds] = useState(new Set(['two-sum']));

  // Fetch student stats from backend on mount
  useEffect(() => {
    let isMounted = true;
    getStudentStats('STU-2026-042')
      .then((data) => {
        if (!isMounted || !data) return;
        setStudent((prev) => ({
          ...prev,
          ...data,
          handle: data.handle || prev.handle,
          name: data.name || prev.name,
          level: data.level || prev.level,
          totalXp: data.totalXp || prev.totalXp,
          nextLevelXp: data.nextLevelXp || prev.nextLevelXp,
          streak: data.streak || prev.streak,
          accuracy: data.accuracy || prev.accuracy,
          globalRank: data.globalRank || prev.globalRank,
          problemsSolved: data.problemsSolved || prev.problemsSolved,
        }));
        if (data.totalXp) {
          setAvailablePoints(data.totalXp);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const awardXp = (xp, questionId) => {
    setStudent((prev) => {
      const newXp = prev.totalXp + xp;
      const isLevelUp = newXp >= prev.nextLevelXp;
      const newLevel = isLevelUp ? prev.level + 1 : prev.level;
      const nextMax = isLevelUp ? prev.nextLevelXp + 500 : prev.nextLevelXp;
      return {
        ...prev,
        totalXp: newXp,
        level: newLevel,
        nextLevelXp: nextMax,
        problemsSolved: prev.problemsSolved + 1,
      };
    });
    setAvailablePoints((prev) => prev + xp);
    if (questionId) {
      setSolvedIds((prev) => new Set([...prev, questionId]));
    }
  };

  const redeemReward = (rewardId) => {
    const item = rewards.find((r) => r.id === rewardId);
    if (!item) throw new Error('Reward item not found.');
    if (availablePoints < item.points) {
      throw new Error(`Insufficient points. Need ${item.points} points, but you have ${availablePoints}.`);
    }
    if (item.stock <= 0) {
      throw new Error(`Item "${item.title}" is currently out of stock.`);
    }

    // Deduct points
    setAvailablePoints((prev) => prev - item.points);

    // Decrement stock
    setRewards((prev) =>
      prev.map((r) => (r.id === rewardId ? { ...r, stock: r.stock - 1 } : r))
    );

    // Add to redemption history
    const newEntry = {
      id: `red-${Date.now()}`,
      title: item.title,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Pending',
      points: item.points,
    };
    setRedemptions((prev) => [newEntry, ...prev]);

    return newEntry;
  };

  const updateProfile = ({ name, handle, avatar }) => {
    setStudent((prev) => ({
      ...prev,
      name: name || prev.name,
      handle: handle || prev.handle,
      avatar: avatar || prev.avatar,
    }));
  };

  const toggleAdmin = () => {
    setIsAdmin((prev) => !prev);
  };

  return (
    <StudentContext.Provider
      value={{
        student,
        isAdmin,
        setIsAdmin,
        toggleAdmin,
        availablePoints,
        rewards,
        redemptions,
        solvedIds,
        awardXp,
        redeemReward,
        updateProfile,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
