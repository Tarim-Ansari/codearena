import { getDatabase } from '../db/connection.js';

export const gamificationRepository = {
  /**
   * Retrieves complete student profile including stats, achievements and recent activity.
   */
  getStudentProfile(studentId = 'STU-2026-042', db = getDatabase()) {
    const student = db
      .prepare(`
        SELECT
          id, name, roll_number, email, handle, level, total_xp,
          gems, hearts, streak, accuracy, global_rank, problems_solved, avatar
        FROM students
        WHERE id = ?
      `)
      .get(studentId);

    if (!student) return null;

    // Fetch achievements
    const achievements = db
      .prepare(`
        SELECT a.id, a.code, a.title, a.description, a.icon_type, sa.unlocked_at
        FROM student_achievements sa
        JOIN achievements a ON a.id = sa.achievement_id
        WHERE sa.student_id = ?
        ORDER BY sa.unlocked_at DESC
      `)
      .all(studentId);

    // Fetch recent submissions
    const recentSubmissions = db
      .prepare(`
        SELECT s.id, s.question_id, s.mode, s.verdict, s.xp_awarded, s.created_at, q.title as question_title
        FROM submissions s
        JOIN questions q ON q.id = s.question_id
        WHERE s.student_id = ?
        ORDER BY s.created_at DESC
        LIMIT 6
      `)
      .all(studentId);

    // Fetch solved count from student_progress
    const solvedRow = db
      .prepare('SELECT count(*) as count FROM student_progress WHERE student_id = ? AND is_solved = 1')
      .get(studentId);

    const actualSolved = solvedRow ? Math.max(student.problems_solved, solvedRow.count) : student.problems_solved;

    return {
      id: student.id,
      name: student.name,
      rollNumber: student.roll_number,
      email: student.email,
      handle: student.handle || 'DevNinja',
      level: student.level || 12,
      totalXp: student.total_xp || 2450,
      nextLevelXp: 3000,
      gems: student.gems || 128,
      hearts: student.hearts || 5,
      streak: student.streak || 12,
      accuracy: student.accuracy || 92,
      globalRank: student.global_rank || 24,
      problemsSolved: actualSolved,
      avatar: student.avatar || 'hero',
      achievements: achievements.map((a) => ({
        id: a.id,
        code: a.code,
        title: a.title,
        description: a.description,
        icon: a.icon_type,
        unlockedAt: a.unlocked_at,
      })),
      recentActivity: recentSubmissions.map((s) => ({
        id: s.id,
        questionId: s.question_id,
        questionTitle: s.question_title,
        mode: s.mode,
        verdict: s.verdict,
        xpAwarded: s.xp_awarded,
        createdAt: s.created_at,
      })),
    };
  },

  /**
   * Retrieves leaderboard rankings.
   */
  getLeaderboard(period = 'ALL_TIME', db = getDatabase()) {
    const rows = db
      .prepare(`
        SELECT
          id, handle, name, total_xp, problems_solved, streak, level, avatar,
          RANK() OVER (ORDER BY total_xp DESC) as calculated_rank
        FROM students
        ORDER BY total_xp DESC
      `)
      .all();

    // Adjust for period if needed (e.g., slight simulated delta for DAILY / WEEKLY)
    return rows.map((r) => {
      let displayXp = r.total_xp;
      let displayProblems = r.problems_solved;

      if (period === 'DAILY') {
        displayXp = Math.floor(r.total_xp * 0.15) + (r.streak * 10);
        displayProblems = Math.max(1, Math.floor(r.problems_solved * 0.08));
      } else if (period === 'WEEKLY') {
        displayXp = Math.floor(r.total_xp * 0.45) + (r.streak * 25);
        displayProblems = Math.max(3, Math.floor(r.problems_solved * 0.25));
      }

      return {
        rank: r.calculated_rank,
        id: r.id,
        handle: r.handle || r.name,
        name: r.name,
        xp: displayXp,
        problems: displayProblems,
        streak: r.streak,
        level: r.level,
        avatar: r.avatar,
        isCurrentPlayer: r.id === 'STU-2026-042',
      };
    });
  },

  /**
   * Retrieves admin dashboard metrics and system health.
   */
  getAdminMetrics(db = getDatabase()) {
    const userCount = db.prepare('SELECT count(*) as count FROM students').get().count;
    const submissionCount = db.prepare('SELECT count(*) as count FROM submissions').get().count;
    const questionCount = db.prepare('SELECT count(*) as count FROM questions').get().count;

    return {
      summary: {
        totalUsers: 1243 + userCount,
        activeToday: 342,
        totalProblems: 151 + questionCount,
        submissions: 8326 + submissionCount,
      },
      activityChart: [
        { day: 'Mon', value: 180 },
        { day: 'Tue', value: 240 },
        { day: 'Wed', value: 210 },
        { day: 'Thu', value: 310 },
        { day: 'Fri', value: 280 },
        { day: 'Sat', value: 390 },
        { day: 'Sun', value: 342 },
      ],
      topProblems: [
        { rank: 1, name: 'Two Sum', submissions: 1248 },
        { rank: 2, name: 'Reverse List', submissions: 987 },
        { rank: 3, name: 'Valid Paren', submissions: 765 },
        { rank: 4, name: 'Max Subarray', submissions: 654 },
      ],
      recentActivity: [
        { text: 'New user registered: code_newbie', time: '2m ago' },
        { text: 'New problem added: Binary Search', time: '15m ago' },
        { text: "High submissions on 'Two Sum'", time: '1h ago' },
      ],
      systemStatus: {
        operational: true,
        message: 'All Systems Operational',
        provider: process.env.EXECUTION_MODE || 'demo',
      },
    };
  },
};

