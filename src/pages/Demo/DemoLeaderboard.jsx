import { Link } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import { BannerFlag, PixelAvatar } from '../../components/common/PixelGraphics';
import { useDemo } from '../../context/DemoContext';
import { Trophy, Crown, Star, TrendingUp, Swords, RotateCcw } from 'lucide-react';
import '../../styles/arcade.css';

export default function DemoLeaderboard() {
  const { student, leaderboard, currentRank, resetDemo } = useDemo();

  const topThree = leaderboard.slice(0, 3);
  const restRows = leaderboard.slice(3);
  const nextAbove = currentRank > 1 ? leaderboard[currentRank - 2] : null;
  const xpToNext = nextAbove ? Math.max(1, nextAbove.xp - student.totalXp + 1) : 0;

  return (
    <ArcadeLayout demoConfig={{ student, onResetDemo: resetDemo }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <Trophy className="w-6 h-6 text-amber-400" />
                <h2 className="rpg-banner-title" style={{ fontSize: 22 }}>DEMO LEADERBOARD</h2>
                <Trophy className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="rpg-banner-ribbon">
                  Isolated Demo Standings • Updates Live as You Solve Demo Challenges
                </span>
              </div>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="rpg-podium-wrap">
          {topThree[1] && (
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
                <PixelAvatar type={topThree[1].avatar} size={48} />
              </div>
              <div className="rpg-pedestal-silver">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: topThree[1].isCurrent ? '#4ade80' : '#f8fafc' }}>
                  {topThree[1].handle}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#cbd5e1', marginTop: 3 }}>
                  Lv. {topThree[1].level} | {topThree[1].xp} XP
                </div>
              </div>
            </div>
          )}

          {topThree[0] && (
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
                <Crown className="w-3.5 h-3.5 text-amber-300" />
                <span>1</span>
              </div>
              <div style={{ marginBottom: 6 }}>
                <PixelAvatar type={topThree[0].avatar} size={56} />
              </div>
              <div className="rpg-pedestal-gold" style={{ padding: '16px 24px 14px' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 'bold', color: topThree[0].isCurrent ? '#4ade80' : '#fffbeb' }}>
                  {topThree[0].handle}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#fef08a', marginTop: 4 }}>
                  Lv. {topThree[0].level} | {topThree[0].xp} XP
                </div>
              </div>
            </div>
          )}

          {topThree[2] && (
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
                <PixelAvatar type={topThree[2].avatar} size={48} />
              </div>
              <div className="rpg-pedestal-bronze">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: topThree[2].isCurrent ? '#4ade80' : '#f8fafc' }}>
                  {topThree[2].handle}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#fed7aa', marginTop: 3 }}>
                  Lv. {topThree[2].level} | {topThree[2].xp} XP
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Table + Your Rank */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 20,
            marginTop: 16,
            alignItems: 'start',
          }}
        >
          <div className="rpg-panel-gold" style={{ overflow: 'hidden', gridColumn: 'span 2' }}>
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
                        SOLVED
                      </span>
                    </th>
                    <th style={{ padding: '12px 16px', textAlign: 'right' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        DEMO XP
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  {(restRows.length > 0 ? restRows : leaderboard).map((row) => (
                    <tr
                      key={row.id}
                      className={row.isCurrent ? 'rpg-leaderboard-highlight' : ''}
                      style={{
                        borderBottom: '1px solid #1e293b',
                        background: row.isCurrent ? 'rgba(34, 197, 94, 0.14)' : 'transparent',
                      }}
                    >
                      <td style={{ padding: '10px 16px', fontWeight: 'bold', color: row.isCurrent ? '#4ade80' : '#cbd5e1' }}>
                        {row.rank}
                      </td>
                      <td style={{ padding: '10px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              background: '#090c10',
                              border: row.isCurrent ? '1.5px solid #4ade80' : '1px solid #334155',
                              borderRadius: 3,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <PixelAvatar type={row.avatar} size={22} />
                          </div>
                          <span style={{ fontWeight: 'bold', color: row.isCurrent ? '#4ade80' : '#f8fafc' }}>
                            {row.handle} {row.isCurrent ? '(You)' : ''}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '10px 16px', color: '#fbbf24' }}>Lv. {row.level}</td>
                      <td style={{ padding: '10px 16px', color: '#cbd5e1' }}>{row.problemsSolved}</td>
                      <td
                        style={{
                          padding: '10px 16px',
                          textAlign: 'right',
                          fontWeight: 'bold',
                          color: row.isCurrent ? '#4ade80' : '#fbbf24',
                        }}
                      >
                        {row.xp} XP
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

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
              YOUR DEMO RANK
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '12px 14px',
                background: '#090c10',
                border: '2px solid #22c55e',
                borderRadius: 6,
                marginBottom: 14,
              }}
            >
              <PixelAvatar type={student.avatar} size={38} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 'bold', color: '#4ade80' }}>
                  #{currentRank} {student.handle}
                </div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#fbbf24', marginTop: 2 }}>
                  Lv. {student.level}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <div style={{ background: '#090c10', border: '1px solid #1e293b', borderRadius: 5, padding: 10, textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>Solved</div>
                <div style={{ fontSize: 18, fontWeight: 'bold', color: '#f8fafc', fontFamily: 'var(--font-mono)' }}>
                  {student.problemsSolved}
                </div>
              </div>
              <div style={{ background: '#090c10', border: '1px solid #1e293b', borderRadius: 5, padding: 10, textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>Demo XP</div>
                <div style={{ fontSize: 18, fontWeight: 'bold', color: '#fbbf24', fontFamily: 'var(--font-mono)' }}>
                  {student.totalXp}
                </div>
              </div>
            </div>

            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8', marginBottom: 14 }}>
              {nextAbove
                ? `Earn +${xpToNext} XP to pass ${nextAbove.handle} (#${nextAbove.rank})`
                : 'You are #1 on the Demo Leaderboard!'}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Link to="/demo" className="btn-arcade btn-arcade-green" style={{ width: '100%', fontSize: 9 }}>
                <Swords className="w-3.5 h-3.5" />
                <span>Solve More Problems</span>
              </Link>
              <button
                type="button"
                onClick={resetDemo}
                className="btn-arcade btn-arcade-brown"
                style={{ width: '100%', fontSize: 9 }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Standings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </ArcadeLayout>
  );
}
