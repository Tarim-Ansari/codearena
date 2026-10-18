import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArcadeTopBar,
  PixelAvatar,
} from '../../components/common/PixelGraphics';
import { getLeaderboard, getStudentStats } from '../../services/coding/codingService';
import { ArrowLeft } from 'lucide-react';
import '../../styles/arcade.css';

export default function Leaderboard() {
  const [period, setPeriod] = useState('DAILY');
  const [rankings, setRankings] = useState([]);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    getStudentStats('STU-2026-042')
      .then((data) => {
        if (data) setStudent(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    getLeaderboard(period)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRankings(data);
        } else {
          // Fallback mock data matching screenshot 4 if backend offline
          setRankings([
            { rank: 1, handle: 'CodeMaster_09', xp: 9820, problems: 132, avatar: 'wizard' },
            { rank: 2, handle: 'syntax_samurai', xp: 8750, problems: 118, avatar: 'samurai' },
            { rank: 3, handle: 'bug_hunter', xp: 7650, problems: 101, avatar: 'hunter' },
            { rank: 24, handle: 'DevNinja', xp: 2450, problems: 87, avatar: 'hero', isCurrentPlayer: true },
            { rank: 25, handle: 'loop_wizard', xp: 2300, problems: 81, avatar: 'mage' },
          ]);
        }
      })
      .catch(() => {});
  }, [period]);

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

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 space-y-5">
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
            4. LEADERBOARD
          </div>
          <Link
            to="/dashboard"
            className="text-xs text-stone-400 hover:text-amber-300 font-mono"
          >
            My Profile &gt;
          </Link>
        </div>

        {/* Period Filter Tabs */}
        <div className="flex items-center justify-center gap-2">
          {['DAILY', 'WEEKLY', 'ALL TIME'].map((p) => {
            const isActive = period === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`btn-arcade text-xs px-5 py-2 tracking-wider ${
                  isActive ? 'btn-arcade-green' : 'bg-[#15221c] border-2 border-[#2b3e34] text-stone-400 hover:text-stone-200'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>

        {/* Leaderboard Table Card */}
        <div className="pixel-panel overflow-hidden bg-[#131d18]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#2c3f35] bg-[#0e1612] text-[10px] text-stone-400 pixel-title">
                  <th className="py-3 px-4">RANK</th>
                  <th className="py-3 px-4">PLAYER</th>
                  <th className="py-3 px-4 text-right">XP</th>
                  <th className="py-3 px-4 text-right">PROBLEMS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#22352b] text-xs">
                {rankings.map((player) => {
                  const isCurrent = player.isCurrentPlayer || player.handle === 'DevNinja';
                  return (
                    <tr
                      key={player.rank + player.handle}
                      className={`transition-colors ${
                        isCurrent
                          ? 'leaderboard-row-highlight text-amber-200 font-bold'
                          : 'hover:bg-[#1a2921] text-stone-300'
                      }`}
                    >
                      {/* Rank Number */}
                      <td className="py-3 px-4 font-mono font-bold">
                        {player.rank === 1 ? (
                          <span className="inline-flex items-center gap-1 text-amber-300">
                            👑 1
                          </span>
                        ) : player.rank === 2 ? (
                          <span className="inline-flex items-center gap-1 text-slate-300">
                            🥈 2
                          </span>
                        ) : player.rank === 3 ? (
                          <span className="inline-flex items-center gap-1 text-amber-600">
                            🥉 3
                          </span>
                        ) : (
                          player.rank
                        )}
                      </td>

                      {/* Player Info with Avatar */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="p-1 border border-stone-700 bg-black/40 rounded-sm">
                            <PixelAvatar
                              type={
                                player.handle === 'CodeMaster_09'
                                  ? 'wizard'
                                  : player.handle === 'DevNinja'
                                  ? 'hero'
                                  : 'samurai'
                              }
                              size={28}
                            />
                          </div>
                          <span className="font-semibold">{player.handle}</span>
                        </div>
                      </td>

                      {/* XP Count */}
                      <td className="py-3 px-4 text-right font-mono font-bold text-amber-400">
                        {player.xp.toLocaleString()}
                      </td>

                      {/* Problems Count */}
                      <td className="py-3 px-4 text-right font-mono text-cyan-400">
                        {player.problems}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Motivational Footer Banner */}
        <div className="text-center pt-2">
          <p className="text-xs text-amber-400 font-bold tracking-wider pixel-title drop-shadow">
            Climb the ranks. Become the legend. ✨
          </p>
        </div>
      </main>
    </div>
  );
}
