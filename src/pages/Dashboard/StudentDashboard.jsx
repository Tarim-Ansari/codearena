import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArcadeTopBar,
  PixelAvatar,
} from '../../components/common/PixelGraphics';
import { getStudentStats } from '../../services/coding/codingService';
import {
  Flame,
  Swords,
  Target,
  Crown,
  Medal,
  Award,
  BookOpen,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function StudentDashboard() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getStudentStats('STU-2026-042')
      .then((data) => {
        if (data) setProfile(data);
      })
      .catch((err) => console.error('Failed to load student stats:', err));
  }, []);

  const xpPercent = profile
    ? Math.min(100, Math.round((profile.totalXp / profile.nextLevelXp) * 100))
    : 81;

  // 7-day XP Overview bar heights (Mon - Sun)
  const weeklyActivity = [
    { day: 'Mon', value: 45 },
    { day: 'Tue', value: 65 },
    { day: 'Wed', value: 35 },
    { day: 'Thu', value: 80 },
    { day: 'Fri', value: 50 },
    { day: 'Sat', value: 70 },
    { day: 'Sun', value: 95 },
  ];

  return (
    <div className="arcade-bg min-h-screen flex flex-col font-mono text-gray-200">
      {/* Top Status Bar */}
      <ArcadeTopBar
        hearts={profile?.hearts ?? 5}
        level={profile?.level ?? 12}
        currentXp={profile?.totalXp ?? 2450}
        maxXp={profile?.nextLevelXp ?? 3000}
        gems={profile?.gems ?? 128}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-5">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-300 font-mono transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>&lt; Back to Kiosk</span>
          </Link>
          <div className="text-[11px] text-amber-400 font-bold tracking-widest pixel-title">
            2. STUDENT DASHBOARD
          </div>
          <Link
            to="/coding"
            className="btn-arcade btn-arcade-green text-[10px] py-1.5 px-3"
          >
            ENTER ARENA &gt;
          </Link>
        </div>

        {/* Row 1: Profile & Top Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {/* PROFILE Card */}
          <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
            <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              PROFILE
            </span>
            <div className="p-1.5 border-2 border-emerald-600/60 bg-black/40 rounded-sm">
              <PixelAvatar type="hero" size={50} />
            </div>
            <div>
              <div className="font-bold text-sm text-stone-100">{profile?.handle || 'DevNinja'}</div>
              <div className="text-xs text-amber-400 font-mono">Level {profile?.level || 12}</div>
            </div>
            {/* XP progress */}
            <div className="w-full space-y-1">
              <div className="w-full arcade-progress-bar">
                <div className="arcade-progress-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <div className="text-[9px] text-emerald-400 font-mono">
                {profile?.totalXp || 2450}/{profile?.nextLevelXp || 3000} XP
              </div>
            </div>
          </div>

          {/* STREAK Card */}
          <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
            <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              STREAK
            </span>
            <div className="flex items-center gap-1.5 text-orange-400">
              <Flame className="w-6 h-6 text-orange-400 fill-orange-500 animate-pulse" />
              <span className="text-xl font-bold font-mono">1</span>
            </div>
            <span className="text-xs font-bold text-orange-300 font-mono">
              {profile?.streak || 12} DAYS
            </span>
          </div>

          {/* PROBLEMS SOLVED Card */}
          <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
            <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              PROBLEMS SOLVED
            </span>
            <div className="flex items-center gap-1.5 text-cyan-400">
              <Swords className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-xl font-bold text-cyan-300 font-mono">
              {profile?.problemsSolved || 87}
            </span>
          </div>

          {/* ACCURACY Card */}
          <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
            <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              ACCURACY
            </span>
            <div className="flex items-center gap-1.5 text-amber-400">
              <Target className="w-6 h-6 text-amber-400" />
            </div>
            <span className="text-xl font-bold text-amber-300 font-mono">
              {profile?.accuracy || 92}%
            </span>
          </div>

          {/* GLOBAL RANK Card */}
          <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
            <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              GLOBAL RANK
            </span>
            <div className="flex items-center gap-1.5 text-yellow-400">
              <Crown className="w-6 h-6 text-yellow-400 fill-yellow-500" />
            </div>
            <span className="text-xl font-bold text-yellow-300 font-mono">
              #{profile?.globalRank || 24}
            </span>
          </div>
        </div>

        {/* Row 2: Rank badge, Challenge Progress, XP Chart, Achievements & Recent Activity */}
        <div className="grid grid-cols-12 gap-5 items-start">
          {/* Left Column: Rank Badge */}
          <div className="col-span-12 sm:col-span-4 md:col-span-2 space-y-4">
            <div className="pixel-panel p-4 flex flex-col items-center justify-center text-center space-y-2 bg-[#16221c]">
              <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
                RANK
              </span>
              <div className="p-2 border-2 border-amber-600/50 bg-black/40 rounded-full">
                <Medal className="w-8 h-8 text-amber-400" />
              </div>
              <div className="text-2xl font-bold text-amber-300 font-mono">
                #{profile?.globalRank || 24}
              </div>
            </div>
          </div>

          {/* Center Column: Challenge Progress & XP Overview */}
          <div className="col-span-12 sm:col-span-8 md:col-span-6 space-y-4">
            {/* Challenge Progress */}
            <div className="pixel-panel p-4 space-y-3 bg-[#16221c]">
              <div className="flex items-center justify-between text-[10px] tracking-wider font-bold text-stone-300 pixel-title">
                <span>CHALLENGE PROGRESS</span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-stone-200">ARRAY ADVENTURE</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    Medium
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="flex-1 arcade-progress-bar h-3.5">
                    <div className="arcade-progress-fill" style={{ width: '60%' }} />
                  </div>
                  <span className="text-xs font-bold text-emerald-400 font-mono">60%</span>
                </div>
              </div>
            </div>

            {/* XP Overview Chart */}
            <div className="pixel-panel p-4 space-y-3 bg-[#16221c]">
              <div className="text-[10px] tracking-wider font-bold text-stone-300 pixel-title">
                XP OVERVIEW
              </div>

              {/* Bar Chart Container */}
              <div className="h-28 flex items-end justify-between gap-2 pt-4 px-2 border-b border-stone-800">
                {weeklyActivity.map((bar) => (
                  <div key={bar.day} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <div
                      className="w-full max-w-[28px] bg-emerald-500 border border-emerald-400 rounded-t-sm transition-all duration-300 hover:bg-emerald-400"
                      style={{ height: `${bar.value}%` }}
                      title={`${bar.day}: ${bar.value} XP`}
                    />
                    <span className="text-[10px] text-stone-400 font-mono">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Achievements & Recent Activity */}
          <div className="col-span-12 md:col-span-4 space-y-4">
            {/* Achievements Card */}
            <div className="pixel-panel p-4 space-y-3 bg-[#16221c]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] tracking-wider font-bold text-stone-300 pixel-title">
                  ACHIEVEMENTS
                </span>
                <Link
                  to="/leaderboard"
                  className="text-[10px] text-amber-400 hover:text-amber-300 inline-flex items-center font-mono"
                >
                  <span>View All</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>

              {/* 4 Badges Grid */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                <div className="flex flex-col items-center p-2 bg-black/40 border border-amber-600/40 rounded" title="First Blood">
                  <ShieldCheck className="w-6 h-6 text-amber-400" />
                </div>
                <div className="flex flex-col items-center p-2 bg-black/40 border border-emerald-600/40 rounded" title="Streak Warrior">
                  <BookOpen className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="flex flex-col items-center p-2 bg-black/40 border border-cyan-600/40 rounded" title="Speed Demon">
                  <Swords className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex flex-col items-center p-2 bg-black/40 border border-blue-600/40 rounded" title="Array Master">
                  <Award className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </div>

            {/* Recent Activity Card */}
            <div className="pixel-panel p-4 space-y-2.5 bg-[#16221c]">
              <div className="text-[10px] tracking-wider font-bold text-stone-300 pixel-title">
                RECENT ACTIVITY
              </div>

              <div className="space-y-2 text-xs">
                {profile?.recentActivity?.length > 0 ? (
                  profile.recentActivity.map((act, idx) => (
                    <div
                      key={act.id || idx}
                      className="flex items-center justify-between py-1.5 border-b border-stone-800/60 last:border-0"
                    >
                      <span className="text-stone-300 font-mono">
                        Solved '{act.questionTitle || act.questionId}'
                      </span>
                      <span className="text-emerald-400 font-bold font-mono">
                        +{act.xpAwarded || 50} XP
                      </span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="flex items-center justify-between py-1.5 border-b border-stone-800/60">
                      <span className="text-stone-300 font-mono">Solved 'Two Sum'</span>
                      <span className="text-emerald-400 font-bold font-mono">+50 XP</span>
                    </div>
                    <div className="flex items-center justify-between py-1.5">
                      <span className="text-stone-300 font-mono">Solved 'Reverse List'</span>
                      <span className="text-emerald-400 font-bold font-mono">+50 XP</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
