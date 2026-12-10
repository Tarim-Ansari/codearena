import { useState } from 'react';
import { Link } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import { PixelAvatar, PixelAchievementBadge } from '../../components/common/PixelGraphics';
import { useDemo } from '../../context/DemoContext';
import { DEMO_QUESTIONS, DEMO_ACHIEVEMENTS_CATALOG } from '../../data/demo/demoQuestions';
import {
  Swords,
  Flame,
  Target,
  Crown,
  Trophy,
  CheckCircle2,
  RotateCcw,
  Edit3,
  X,
  Lock,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function DemoProfile() {
  const {
    student,
    solvedIds,
    unlockedAchievements,
    submissions,
    currentRank,
    updateDemoProfile,
    resetDemo,
  } = useDemo();

  const [isEditing, setIsEditing] = useState(false);
  const [editHandle, setEditHandle] = useState(student.handle);
  const [editName, setEditName] = useState(student.name);
  const [editAvatar, setEditAvatar] = useState(student.avatar);

  const xpNumerator = student.totalXp - (student.currentLevelFloor || 0);
  const xpDenominator = Math.max(1, student.nextLevelXp - (student.currentLevelFloor || 0));
  const xpPercent = Math.min(100, Math.round((xpNumerator / xpDenominator) * 100));

  const handleSave = (e) => {
    e.preventDefault();
    updateDemoProfile({ name: editName, handle: editHandle, avatar: editAvatar });
    setIsEditing(false);
  };

  return (
    <ArcadeLayout demoConfig={{ student, onResetDemo: resetDemo }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Profile Hero Card */}
        <div
          className="rpg-panel-gold"
          style={{
            padding: '22px 26px',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div
              style={{
                width: 74,
                height: 74,
                background: '#090c10',
                border: '3px solid #fbbf24',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PixelAvatar type={student.avatar || 'hero'} size={60} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 'bold', color: '#f8fafc', margin: 0 }}>
                  {student.handle}
                </h2>
                <span
                  style={{
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 7,
                    background: '#4c1d95',
                    border: '1px solid #a78bfa',
                    color: '#ede9fe',
                    padding: '3px 7px',
                    borderRadius: 3,
                  }}
                >
                  DEMO PROFILE
                </span>
              </div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 2 }}>
                {student.name} • {student.department}
              </div>

              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 10, color: '#fbbf24' }}>
                  Lv. {student.level}
                </span>
                <div style={{ width: 220 }}>
                  <div
                    style={{
                      height: 11,
                      background: '#090c10',
                      border: '1.5px solid #334155',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${xpPercent}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                      }}
                    />
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                    {student.totalXp} / {student.nextLevelXp} Demo XP
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setEditHandle(student.handle);
                setEditName(student.name);
                setEditAvatar(student.avatar);
                setIsEditing(true);
              }}
              className="btn-arcade btn-arcade-brown"
              style={{ fontSize: 9 }}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Demo Profile</span>
            </button>
            <button
              type="button"
              onClick={resetDemo}
              className="btn-arcade btn-arcade-red"
              style={{ fontSize: 9 }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            marginBottom: 20,
          }}
        >
          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Swords className="w-7 h-7 text-blue-400" />
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Problems Solved</div>
              <div style={{ fontSize: 22, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                {solvedIds.length} / {DEMO_QUESTIONS.length}
              </div>
            </div>
          </div>

          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Flame className="w-7 h-7 text-orange-400 fill-orange-500" />
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo Streak</div>
              <div style={{ fontSize: 22, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fdba74' }}>
                {student.streak} {student.streak === 1 ? 'Day' : 'Days'}
              </div>
            </div>
          </div>

          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Target className="w-7 h-7 text-amber-400" />
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo Accuracy</div>
              <div style={{ fontSize: 22, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                {student.accuracy}%
              </div>
            </div>
          </div>

          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Crown className="w-7 h-7 text-amber-400 fill-amber-400" />
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo Rank</div>
              <div style={{ fontSize: 22, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                #{currentRank}
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Recent Demo Submissions */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 20,
          }}
        >
          {/* Demo Achievements */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fbbf24',
                marginBottom: 16,
              }}
            >
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Demo Achievements ({unlockedAchievements.length}/{DEMO_ACHIEVEMENTS_CATALOG.length})</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 14 }}>
              {DEMO_ACHIEVEMENTS_CATALOG.map((ach) => {
                const isUnlocked = unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      padding: 10,
                      borderRadius: 6,
                      background: isUnlocked ? 'rgba(34, 197, 94, 0.08)' : '#090c10',
                      border: isUnlocked ? '1px solid #22c55e' : '1px solid #1e293b',
                      opacity: isUnlocked ? 1 : 0.55,
                    }}
                  >
                    <PixelAchievementBadge code={ach.code} size={46} />
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 'bold', color: '#f8fafc', marginTop: 6 }}>
                      {ach.title}
                    </div>
                    <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>{ach.description}</div>
                    <div style={{ fontSize: 9, marginTop: 4, fontFamily: 'var(--font-mono)', color: isUnlocked ? '#4ade80' : '#64748b' }}>
                      {isUnlocked ? '✔ Unlocked' : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}><Lock className="w-3 h-3" /> Locked</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Demo Submissions */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fbbf24',
                marginBottom: 14,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Demo Submission History</span>
              </span>
              <Link to="/demo" style={{ fontSize: 11, color: '#38bdf8', textDecoration: 'none' }}>
                Go to Problems →
              </Link>
            </div>

            {submissions.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: '#64748b', fontSize: 12 }}>
                No demo submissions yet. Solve a problem in Demo Mode to record history and earn XP!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 280, overflowY: 'auto' }} className="custom-scrollbar">
                {submissions.map((sub) => {
                  const isAcc = sub.verdict === 'ACCEPTED';
                  return (
                    <Link
                      key={sub.id}
                      to={`/demo/coding/${sub.questionId}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '9px 12px',
                        background: '#090c10',
                        border: isAcc ? '1px solid #16a34a' : '1px solid #334155',
                        borderRadius: 5,
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        textDecoration: 'none',
                      }}
                    >
                      <div>
                        <div style={{ color: '#f8fafc', fontWeight: 'bold' }}>{sub.questionTitle}</div>
                        <div style={{ color: isAcc ? '#4ade80' : '#f87171', fontSize: 10 }}>
                          {sub.verdict.replace(/_/g, ' ')} • {sub.language} ({sub.passedCount}/{sub.totalCount})
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: sub.xpAwarded > 0 ? '#fbbf24' : '#94a3b8', fontWeight: 'bold' }}>
                          {sub.xpAwarded > 0 ? `+${sub.xpAwarded} XP` : '+0 XP'}
                        </div>
                        <div style={{ color: '#64748b', fontSize: 9 }}>
                          {sub.createdAt ? new Date(sub.createdAt).toLocaleTimeString() : 'Just now'}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Edit Demo Profile Modal */}
        {isEditing && (
          <div className="rpg-modal-overlay">
            <div className="rpg-modal-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 11, color: '#fbbf24', margin: 0 }}>
                  EDIT DEMO PROFILE
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                    Demo Handle:
                  </label>
                  <input
                    type="text"
                    value={editHandle}
                    onChange={(e) => setEditHandle(e.target.value)}
                    className="rpg-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                    Display Name:
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="rpg-input"
                    style={{ width: '100%' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 6 }}>
                    Avatar:
                  </label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {['hero', 'wizard', 'samurai', 'hunter'].map((av) => (
                      <button
                        type="button"
                        key={av}
                        onClick={() => setEditAvatar(av)}
                        style={{
                          width: 46,
                          height: 46,
                          background: editAvatar === av ? '#1e293b' : '#090c10',
                          border: editAvatar === av ? '2px solid #fbbf24' : '1px solid #334155',
                          borderRadius: 6,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <PixelAvatar type={av} size={34} />
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                  <button type="button" onClick={() => setIsEditing(false)} className="btn-arcade btn-arcade-brown" style={{ fontSize: 9 }}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-arcade btn-arcade-green" style={{ fontSize: 9 }}>
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ArcadeLayout>
  );
}
