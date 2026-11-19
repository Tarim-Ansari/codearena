import { useState, useEffect } from 'react';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import {
  BannerFlag,
  PixelAvatar,
} from '../../components/common/PixelGraphics';
import { useStudent } from '../../context/StudentContext';
import { getLeaderboard } from '../../services/coding/codingService';
import {
  Trophy,
  Crown,
  Calendar,
  Building,
  Star,
  TrendingUp,
} from 'lucide-react';
import '../../styles/arcade.css';

const DEFAULT_PODIUM = [
  { rank: 2, handle: 'syntax_samurai', level: 13, xp: 8750, avatar: 'samurai' },
  { rank: 1, handle: 'CodeMaster_09', level: 14, xp: 9820, avatar: 'wizard' },
  { rank: 3, handle: 'bug_hunter', level: 13, xp: 7650, avatar: 'hunter' },
];

const DEFAULT_TABLE_ROWS = [
  { rank: 4, handle: 'loop_wizard', level: 13, problems: 128, xp: 7420, avatar: 'hero' },
  { rank: 5, handle: 'array_ace', level: 13, problems: 121, xp: 7310, avatar: 'samurai' },
  { rank: 6, handle: 'recursion_king', level: 12, problems: 118, xp: 7060, avatar: 'purple' },
  { rank: 7, handle: 'DevNinja', level: 12, problems: 87, xp: 2450, avatar: 'hero', isCurrent: true },
  { rank: 8, handle: 'graph_guru', level: 12, problems: 84, xp: 2390, avatar: 'red' },
  { rank: 9, handle: 'stack_master', level: 11, problems: 78, xp: 2210, avatar: 'samurai' },
  { rank: 10, handle: 'dp_expert', level: 11, problems: 76, xp: 2180, avatar: 'hunter' },
];

export default function Leaderboard() {
  const { student } = useStudent();
  const [period, setPeriod] = useState('All Time');
  const [department, setDepartment] = useState('All Departments');
  const [tableData, setTableData] = useState(DEFAULT_TABLE_ROWS);

  useEffect(() => {
    getLeaderboard(period.toUpperCase())
      .then((data) => {
        if (Array.isArray(data) && data.length >= 3) {
          // If server returns leaderboard, dynamically map rows
          // and ensure DevNinja row is present and marked isCurrent
          const rows = data.slice(3).map((d, idx) => ({
            rank: idx + 4,
            handle: d.handle,
            level: d.level || 12,
            problems: d.problems || 85,
            xp: d.xp || d.totalXp || 2400,
            avatar: d.handle === 'DevNinja' ? 'hero' : 'samurai',
            isCurrent: d.handle === student.handle || d.isCurrentPlayer,
          }));
          if (rows.length > 0) setTableData(rows);
        }
      })
      .catch(() => {});
  }, [period, student.handle]);

  return (
    <ArcadeLayout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Top Header Banner with Trophies & Pennants */}
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <Trophy className="w-6 h-6 text-amber-400 fill-amber-500" />
                <h2 className="rpg-banner-title" style={{ fontSize: 22 }}>LEADERBOARD</h2>
                <Trophy className="w-6 h-6 text-amber-400 fill-amber-500" />
              </div>
              <div>
                <span className="rpg-banner-ribbon">Compete with your campus.</span>
              </div>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Filter Bar (Today, This Week, All Time + Department) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            margin: '12px 0 20px',
            flexWrap: 'wrap',
          }}
        >
          {['Today', 'This Week', 'All Time'].map((tab) => {
            const isActive = period === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setPeriod(tab)}
                className={`btn-arcade ${isActive ? 'btn-arcade-green' : 'btn-arcade-brown'}`}
                style={{ fontSize: 9, padding: '7px 14px' }}
              >
                <Calendar className="w-3 h-3" />
                <span>{tab}</span>
              </button>
            );
          })}

          <span style={{ color: '#475569', fontSize: 14 }}>|</span>

          {/* Department Select Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Building className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="rpg-select"
              style={{ fontSize: 9, padding: '6px 12px' }}
            >
              <option value="All Departments">Department: All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
            </select>
          </div>
        </div>

        {/* Top 3 Podium (Pedestals) */}
        <div className="rpg-podium-wrap">
          {/* #2 syntax_samurai (Silver Pedestal) */}
          <div className="rpg-podium-item" style={{ order: 1 }}>
            <div
              style={{
                background: '#475569',
                border: '2px solid #94a3b8',
                borderRadius: 4,
                color: '#f8fafc',
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                padding: '2px 8px',
                marginBottom: 6,
              }}
            >
              2
            </div>
            <div style={{ marginBottom: 6 }}>
              <PixelAvatar type={DEFAULT_PODIUM[0].avatar} size={48} />
            </div>
            <div className="rpg-pedestal-silver">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#f8fafc' }}>
                {DEFAULT_PODIUM[0].handle}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#cbd5e1', marginTop: 3 }}>
                Lv. {DEFAULT_PODIUM[0].level} | {DEFAULT_PODIUM[0].xp.toLocaleString()} XP
              </div>
            </div>
          </div>

          {/* #1 CodeMaster_09 (Center Gold Pedestal - Tallest) */}
          <div className="rpg-podium-item" style={{ order: 2 }}>
            <div
              style={{
                background: '#b45309',
                border: '2px solid #fbbf24',
                borderRadius: 4,
                color: '#fef08a',
                fontFamily: 'var(--font-pixel)',
                fontSize: 10,
                padding: '3px 10px',
                marginBottom: 6,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Crown className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              <span>1</span>
            </div>
            <div style={{ marginBottom: 6 }}>
              <PixelAvatar type={DEFAULT_PODIUM[1].avatar} size={56} />
            </div>
            <div className="rpg-pedestal-gold" style={{ padding: '16px 24px 14px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 'bold', color: '#fffbeb' }}>
                {DEFAULT_PODIUM[1].handle}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#fef08a', marginTop: 4 }}>
                Lv. {DEFAULT_PODIUM[1].level} | {DEFAULT_PODIUM[1].xp.toLocaleString()} XP
              </div>
            </div>
          </div>

          {/* #3 bug_hunter (Bronze Pedestal) */}
          <div className="rpg-podium-item" style={{ order: 3 }}>
            <div
              style={{
                background: '#78350f',
                border: '2px solid #d97706',
                borderRadius: 4,
                color: '#fed7aa',
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                padding: '2px 8px',
                marginBottom: 6,
              }}
            >
              3
            </div>
            <div style={{ marginBottom: 6 }}>
              <PixelAvatar type={DEFAULT_PODIUM[2].avatar} size={48} />
            </div>
            <div className="rpg-pedestal-bronze">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#f8fafc' }}>
                {DEFAULT_PODIUM[2].handle}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#fed7aa', marginTop: 3 }}>
                Lv. {DEFAULT_PODIUM[2].level} | {DEFAULT_PODIUM[2].xp.toLocaleString()} XP
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid: Left Table (75%) + Right "YOUR RANK" Card (25%) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 310px',
            gap: 20,
            marginTop: 16,
            alignItems: 'start',
          }}
        >
          {/* Left: Ranked Students Table */}
          <div className="rpg-panel-gold" style={{ overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr
                    style={{
                      background: '#0d1117',
                      borderBottom: '2px solid #2d3748',
                      fontFamily: 'var(--font-pixel)',
                      fontSize: 8,
                      color: '#94a3b8',
                    }}
                  >
                    <th style={{ padding: '12px 16px' }}>#</th>
                    <th style={{ padding: '12px 16px' }}>PLAYER</th>
                    <th style={{ padding: '12px 16px' }}>LEVEL</th>
                    <th style={{ padding: '12px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <TrendingUp className="w-3 h-3 text-cyan-400" />
                        PROBLEMS SOLVED
                      </span>
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        XP
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {tableData.map((row) => {
                    const isPlayer = row.isCurrent || row.handle === student.handle;

                    return (
                      <tr
                        key={row.rank}
                        className={isPlayer ? 'rpg-leaderboard-highlight' : ''}
                        style={{
                          borderBottom: '1px solid #1e293b',
                          background: isPlayer ? 'rgba(34, 197, 94, 0.12)' : 'transparent',
                        }}
                      >
                        {/* Rank */}
                        <td style={{ padding: '10px 16px', fontWeight: 'bold', color: isPlayer ? '#4ade80' : '#cbd5e1' }}>
                          {row.rank}
                        </td>

                        {/* Player Avatar + Name */}
                        <td style={{ padding: '10px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div
                              style={{
                                width: 26,
                                height: 26,
                                background: '#090c10',
                                border: isPlayer ? '1.5px solid #4ade80' : '1px solid #334155',
                                borderRadius: 3,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <PixelAvatar type={row.avatar} size={22} />
                            </div>
                            <span style={{ fontWeight: 'bold', color: isPlayer ? '#4ade80' : '#f8fafc' }}>
                              {row.handle}
                            </span>
                          </div>
                        </td>

                        {/* Level */}
                        <td style={{ padding: '10px 16px', color: '#fbbf24' }}>
                          Lv. {row.level}
                        </td>

                        {/* Problems Solved */}
                        <td style={{ padding: '10px 16px', color: '#cbd5e1' }}>
                          {row.problems}
                        </td>

                        {/* XP Count */}
                        <td style={{ padding: '10px 16px', textAlign: 'right', fontWeight: 'bold', color: isPlayer ? '#4ade80' : '#fbbf24' }}>
                          {row.xp.toLocaleString()} XP
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: "YOUR RANK" Card */}
          <div className="rpg-panel-gold" style={{ padding: 18 }}>
            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                color: '#fbbf24',
                textAlign: 'center',
                letterSpacing: 1,
                marginBottom: 14,
              }}
            >
              YOUR RANK
            </div>

            {/* Profile badge frame */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                background: '#090c10',
                border: '2px solid #22c55e',
                borderRadius: 6,
                boxShadow: '0 0 10px rgba(34, 197, 94, 0.25)',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  border: '2px solid #fbbf24',
                  borderRadius: 4,
                  background: '#141820',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PixelAvatar type="hero" size={38} />
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 'bold', color: '#4ade80' }}>
                  #{student.globalRank || 7} {student.handle || 'DevNinja'}
                </div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#fbbf24', marginTop: 2 }}>
                  Lv. {student.level || 12}
                </div>
              </div>
            </div>

            {/* Stats: Problems Solved & Total XP */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  background: '#090c10',
                  border: '1px solid #1e293b',
                  borderRadius: 5,
                  padding: '10px 12px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 9, color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                  Problems Solved
                </div>
                <div style={{ fontSize: 18, fontWeight: 'bold', color: '#f8fafc', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                  {student.problemsSolved || 87}
                </div>
              </div>

              <div
                style={{
                  background: '#090c10',
                  border: '1px solid #1e293b',
                  borderRadius: 5,
                  padding: '10px 12px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 9, color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                  Total XP
                </div>
                <div style={{ fontSize: 18, fontWeight: 'bold', color: '#fbbf24', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                  {student.totalXp.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Next Rank Progress */}
            <div style={{ borderTop: '1px solid #2d3748', paddingTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8', marginBottom: 6 }}>
                <span>Next Rank: <strong style={{ color: '#f8fafc' }}>#6</strong></span>
                <span style={{ color: '#4ade80' }}>+461 XP</span>
              </div>
              <div
                style={{
                  height: 10,
                  background: '#090c10',
                  border: '1px solid #334155',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: '68%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                    boxShadow: '0 0 8px rgba(74, 222, 128, 0.7)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ArcadeLayout>
  );
}
