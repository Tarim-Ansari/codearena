import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArcadeTopBar,
  ArcadeSidebar,
  PixelTorch,
  PixelAvatar,
} from '../../components/common/PixelGraphics';
import { getStudentStats } from '../../services/coding/codingService';
import '../../styles/arcade.css';

export default function KioskHome() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    getStudentStats('STU-2026-042')
      .then((data) => {
        if (data) setStudent(data);
      })
      .catch(() => {});
  }, []);

  const handleStart = () => {
    navigate('/coding');
  };

  return (
    <div className="arcade-bg min-h-screen flex flex-col font-mono text-gray-200">
      {/* Top Status Bar */}
      <ArcadeTopBar
        hearts={student?.hearts ?? 5}
        level={student?.level ?? 12}
        currentXp={student?.totalXp ?? 2450}
        maxXp={student?.nextLevelXp ?? 3000}
        gems={student?.gems ?? 128}
      />

      {/* Main Arcade Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-12 gap-6 items-start">
        {/* Left Vertical Navigation Menu */}
        <div className="col-span-12 sm:col-span-2 md:col-span-1 flex justify-center sm:justify-start">
          <ArcadeSidebar />
        </div>

        {/* Center: Arena Sign, Quest Card, and Start Button */}
        <div className="col-span-12 sm:col-span-10 md:col-span-8 flex flex-col items-center justify-center space-y-6">
          {/* Crossed Swords & Crest */}
          <div className="relative flex flex-col items-center">
            {/* Swords SVG graphic */}
            <svg width="84" height="42" viewBox="0 0 84 42" fill="none" style={{ imageRendering: 'pixelated' }}>
              {/* Left Sword */}
              <path d="M10 38L38 10M38 10L42 14M38 10L34 6M10 38L6 34M10 38L14 42" stroke="#94A3B8" strokeWidth="3" />
              <rect x="8" y="32" width="6" height="2" fill="#F59E0B" transform="rotate(-45 8 32)" />
              {/* Right Sword */}
              <path d="M74 38L46 10M46 10L42 14M46 10L50 6M74 38L78 34M74 38L70 42" stroke="#94A3B8" strokeWidth="3" />
              <rect x="70" y="36" width="6" height="2" fill="#F59E0B" transform="rotate(45 70 36)" />
              {/* Golden Crest */}
              <polygon points="42,2 48,14 36,14" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5" />
            </svg>

            {/* Wooden Plaque Title */}
            <div className="wooden-sign px-10 py-3 shadow-2xl">
              <h1 className="pixel-title text-xl md:text-3xl text-amber-200 tracking-wider text-center drop-shadow-md">
                CODEARENA
              </h1>
            </div>
          </div>

          {/* Center Stone Plaque */}
          <div className="w-full max-w-lg pixel-panel p-6 text-center space-y-3 bg-[#131c17] border-2 border-[#2f4236]">
            <h2 className="text-xl md:text-2xl font-bold text-amber-300 pixel-title">
              Welcome, Champion!
            </h2>
            <p className="text-stone-300 text-sm md:text-base arcade-text tracking-wide">
              Today's Challenge is live.
            </p>
            <p className="text-amber-400 font-bold text-sm tracking-wider">
              Beat it. Earn glory.
            </p>
          </div>

          {/* Big Start Button Flanked by Burning Torches */}
          <div className="flex items-center justify-center gap-6 pt-2">
            <PixelTorch size={42} />

            <button
              type="button"
              onClick={handleStart}
              className="btn-arcade btn-arcade-gold text-sm md:text-base px-8 py-4 tracking-widest cursor-pointer"
            >
              &gt; TAP TO START &lt;
            </button>

            <PixelTorch size={42} />
          </div>

          {/* Access ID Subtitle */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/40 border border-stone-800 rounded text-[11px] text-stone-400 font-mono">
            <span>ID: TAP / NFC / QR</span>
          </div>
        </div>

        {/* Right Side Cards: Champion & Streak */}
        <div className="col-span-12 md:col-span-3 flex flex-col gap-5">
          {/* Today's Champion Card */}
          <div className="pixel-panel p-4 flex flex-col items-center text-center space-y-3 bg-[#15201a]">
            <div className="text-[10px] uppercase font-bold tracking-widest text-amber-400 pixel-title">
              TODAY'S CHAMPION
            </div>
            <div className="p-2 border-2 border-amber-600/60 bg-black/40 rounded">
              <PixelAvatar type="wizard" size={56} />
            </div>
            <div>
              <div className="font-bold text-sm text-stone-200">CodeMaster_09</div>
              <div className="text-xs text-amber-400 font-mono font-semibold">XP: 9820</div>
            </div>
          </div>

          {/* Streak Card */}
          <div className="pixel-panel p-4 flex flex-col items-center text-center space-y-2 bg-[#15201a]">
            <div className="text-[10px] uppercase font-bold tracking-widest text-stone-400 pixel-title">
              STREAK
            </div>
            <div className="flex items-center gap-2 text-orange-400">
              <span className="text-2xl animate-pulse">🔥</span>
              <span className="font-bold text-lg text-orange-300 font-mono tracking-wider">
                {student?.streak ?? 12} DAYS
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Arcade Footer Bar */}
      <footer className="border-t border-[#23332a] bg-[#0c1310] py-2 px-4 text-center text-[10px] text-stone-500 font-mono flex items-center justify-center gap-6">
        <span>⚔️ 8-BIT VIBES</span>
        <span>❤️ PIXEL PERFECT</span>
        <span>💎 ADVENTURE UI</span>
        <span>🛡️ GAME FEEL</span>
        <span>📜 CODE GLORY!</span>
      </footer>
    </div>
  );
}

