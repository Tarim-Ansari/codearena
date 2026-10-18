import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Trophy,
  Tag,
  ChevronDown,
  User,
} from 'lucide-react';

const DEFAULT_TIME_SECONDS = 15 * 60;

function ArenaTimer({ defaultSeconds = DEFAULT_TIME_SECONDS }) {
  const [timeLeft, setTimeLeft] = useState(defaultSeconds);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isTimeCritical = timeLeft < 120 && timeLeft > 0;

  return (
    <div
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono text-xs font-semibold transition-all ${
        isTimeCritical
          ? 'bg-rose-950/60 border-rose-500/60 text-rose-300 animate-pulse'
          : 'bg-slate-800/80 border-slate-700 text-slate-200'
      }`}
    >
      <Clock className={`w-3.5 h-3.5 ${isTimeCritical ? 'text-rose-400' : 'text-cyan-400'}`} />
      <span className="min-w-[42px] tracking-wider">{formatTime(timeLeft)}</span>

      <button
        type="button"
        onClick={() => setIsTimerRunning(!isTimerRunning)}
        className="p-0.5 hover:text-white transition-colors text-slate-400"
        title={isTimerRunning ? 'Pause Timer' : 'Resume Timer'}
      >
        {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
      </button>

      <button
        type="button"
        onClick={() => setTimeLeft(defaultSeconds)}
        className="p-0.5 hover:text-white transition-colors text-slate-400"
        title="Reset Timer"
      >
        <RotateCcw className="w-3 h-3" />
      </button>
    </div>
  );
}

function ArenaHeader({
  question,
  questions = [],
  onSelectQuestion,
  studentId = 'STU-2026-042',
  student = null,
}) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const difficultyColors = {
    EASY: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    MEDIUM: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
    HARD: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
  };

  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 px-4 py-2.5 flex items-center justify-between sticky top-0 z-30 shadow-md">
      {/* Left Section: Back button & Question Selector */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-sm font-medium border border-transparent hover:border-slate-700"
          title="Return to Home / Dashboard"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Exit Arena</span>
        </button>

        <div className="h-5 w-[1px] bg-slate-800" />

        {/* Question Selector dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-sm font-semibold tracking-wide text-white transition-all shadow-inner"
          >
            <span className="text-cyan-400 font-mono">Q.</span>
            <span>{question?.title || 'Select Problem'}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 overflow-hidden">
              <div className="px-3 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                Select DSA Challenge
              </div>
              <div className="max-h-60 overflow-y-auto">
                {questions.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onSelectQuestion(q);
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-slate-800 transition-colors text-xs ${
                      q.id === question?.id
                        ? 'bg-cyan-950/40 text-cyan-300 font-medium'
                        : 'text-slate-300'
                    }`}
                  >
                    <span className="truncate">{q.title}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded border uppercase font-mono ${
                        difficultyColors[q.difficulty] || 'text-slate-400'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Problem Topic Badge */}
        {question?.topic && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/50 text-slate-400 border border-slate-800 text-xs font-medium">
            <Tag className="w-3 h-3 text-cyan-400" />
            <span>{question.topic}</span>
          </div>
        )}
      </div>

      {/* Center Section: Arcade Hearts & Level XP */}
      <div className="hidden md:flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-sm select-none">❤️</span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-amber-300 font-mono">
            Lvl. {student?.level || 12}
          </span>
          <div className="flex flex-col">
            <span className="text-[9px] text-emerald-400 font-mono">
              XP: {student?.totalXp || 2450}/3000
            </span>
            <div className="w-24 arcade-progress-bar h-2">
              <div
                className="arcade-progress-fill"
                style={{ width: `${Math.min(100, Math.round(((student?.totalXp || 2450) / 3000) * 100))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Section: Badges & Timer & Student ID */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Difficulty Pill */}
        {question && (
          <span
            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider border ${
              difficultyColors[question.difficulty] || ''
            }`}
          >
            {question.difficulty}
          </span>
        )}

        {/* XP Reward Badge */}
        {question && (
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold tracking-wide">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>+{question.xp} XP</span>
          </div>
        )}

        <div className="h-5 w-[1px] bg-slate-800 hidden sm:block" />

        {/* Arcade Timer with key to auto-reset cleanly on question switch */}
        <ArenaTimer key={question?.id || 'timer'} defaultSeconds={DEFAULT_TIME_SECONDS} />

        {/* Student Session Identifier */}
        <div
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-950/40 text-indigo-300 border border-indigo-700/40 text-xs font-medium"
          title={student ? `${student.name} (${student.rollNumber})` : `Kiosk Student ID: ${studentId}`}
        >
          <User className="w-3 h-3 text-indigo-400" />
          <span>{student?.name || studentId}</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 ml-0.5 animate-ping" />
        </div>
      </div>
    </header>
  );
}

export default ArenaHeader;