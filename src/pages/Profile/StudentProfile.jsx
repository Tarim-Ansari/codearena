import { useState } from 'react';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import {
  PixelAvatar,
  PixelAchievementBadge,
} from '../../components/common/PixelGraphics';
import { useStudent } from '../../context/StudentContext';
import {
  Swords,
  Flame,
  Target,
  Crown,
  Trophy,
  BarChart3,
  Calendar,
  CheckCircle2,
  Edit3,
  X,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function StudentProfile() {
  const { student, updateProfile } = useStudent();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(student.name || 'Tarim Ansari');
  const [editHandle, setEditHandle] = useState(student.handle || 'DevNinja');
  const [editAvatar, setEditAvatar] = useState(student.avatar || 'hero');

  const xpPercent = Math.min(100, Math.round((student.totalXp / student.nextLevelXp) * 100));

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      handle: editHandle,
      avatar: editAvatar,
    });
    setIsEditing(false);
  };

  const skills = [
    { label: 'Arrays', percent: 80, icon: 'arrays' },
    { label: 'Strings', percent: 60, icon: 'strings' },
    { label: 'Recursion', percent: 40, icon: 'recursion' },
    { label: 'Graphs', percent: 30, icon: 'graphs' },
  ];

  const recentActivities = [
    { text: 'Solved "Two Sum"', xp: 50, time: '2 hours ago' },
    { text: 'Solved "Valid Parentheses"', xp: 50, time: '5 hours ago' },
    { text: 'Solved "Reverse List"', xp: 50, time: '1 day ago' },
  ];

  const weekdays = [
    { day: 'Mon', active: true },
    { day: 'Tue', active: true },
    { day: 'Wed', active: true },
    { day: 'Thu', active: true },
    { day: 'Fri', active: false },
    { day: 'Sat', active: true },
    { day: 'Sun', active: false },
  ];

  return (
    <ArcadeLayout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Top Hero Banner Card with Castle Landscape */}
        <div
          className="rpg-panel-gold"
          style={{
            position: 'relative',
            padding: '24px 28px',
            marginBottom: 20,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          {/* Background Fantasy Castle Landscape Silhouette */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              top: 0,
              width: '50%',
              opacity: 0.25,
              pointerEvents: 'none',
              background: 'linear-gradient(90deg, transparent 0%, #1e293b 100%)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
            }}
          >
            <svg width="340" height="120" viewBox="0 0 340 120" fill="none" style={{ imageRendering: 'pixelated' }}>
              <polygon points="120,40 140,20 160,40 160,120 120,120" fill="#334155" />
              <polygon points="200,30 220,10 240,30 240,120 200,120" fill="#334155" />
              <rect x="150" y="50" width="60" height="70" fill="#1e293b" />
              <path d="M0,90 Q170,50 340,90 L340,120 L0,120 Z" fill="#0f172a" />
            </svg>
          </div>

          {/* Left Avatar + User Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, zIndex: 10 }}>
            {/* Avatar in Gold Frame */}
            <div
              style={{
                width: 76,
                height: 76,
                background: '#090c10',
                border: '3px solid #fbbf24',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(251, 191, 36, 0.4)',
                flexShrink: 0,
              }}
            >
              <PixelAvatar type={student.avatar || 'hero'} size={64} />
            </div>

            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 26,
                  fontWeight: 'bold',
                  color: '#f8fafc',
                  margin: 0,
                  letterSpacing: 0.5,
                }}
              >
                {student.handle || 'DevNinja'}
              </h2>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  color: '#94a3b8',
                  marginTop: 2,
                }}
              >
                {student.name || 'Tarim Ansari'}
              </div>

              {/* Level & XP Bar */}
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 10,
                    color: '#fbbf24',
                  }}
                >
                  Lv. {student.level || 12}
                </span>

                <div style={{ width: 220 }}>
                  <div
                    style={{
                      height: 12,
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
                        boxShadow: '0 0 8px rgba(74, 222, 128, 0.8)',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: '#94a3b8',
                      marginTop: 2,
                    }}
                  >
                    {student.totalXp} / {student.nextLevelXp} XP
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action: Edit Profile Button */}
          <div style={{ zIndex: 10 }}>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="btn-arcade btn-arcade-brown"
              style={{ fontSize: 10, padding: '10px 18px' }}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Row of 4 Metric Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            marginBottom: 20,
          }}
        >
          {/* 1. Problems Solved */}
          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #3b82f6',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60a5fa',
              }}
            >
              <Swords className="w-6 h-6" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Problems Solved</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                {student.problemsSolved || 87}
              </div>
            </div>
          </div>

          {/* 2. Current Streak */}
          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #f97316',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fb923c',
              }}
            >
              <Flame className="w-6 h-6 fill-orange-500" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Current Streak</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fdba74' }}>
                {student.streak || 7} Days
              </div>
            </div>
          </div>

          {/* 3. Accuracy */}
          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #eab308',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#facc15',
              }}
            >
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Accuracy</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                {student.accuracy || 92}%
              </div>
            </div>
          </div>

          {/* 4. Campus Rank */}
          <div className="rpg-panel-bronze" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #fbbf24',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fde047',
              }}
            >
              <Crown className="w-6 h-6 fill-amber-400" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Campus Rank</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                #{student.globalRank || 7}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Achievements (Left) + Skill Progress (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
            gap: 20,
            marginBottom: 20,
          }}
        >
          {/* Achievements Panel */}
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
              <span>Achievements</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {/* Badge 1: First Solve */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PixelAchievementBadge code="first-solve" size={48} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 'bold', color: '#f8fafc', marginTop: 6 }}>
                  First Solve
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                  Solve your first problem
                </div>
              </div>

              {/* Badge 2: Array Apprentice */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PixelAchievementBadge code="array-apprentice" size={48} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 'bold', color: '#f8fafc', marginTop: 6 }}>
                  Array Apprentice
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                  Solve 10 array problems
                </div>
              </div>

              {/* Badge 3: 7-Day Streak */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PixelAchievementBadge code="streak" size={48} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 'bold', color: '#f8fafc', marginTop: 6 }}>
                  7-Day Streak
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                  Maintain 7-day streak
                </div>
              </div>

              {/* Badge 4: Problem Solver */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <PixelAchievementBadge code="problem-solver" size={48} />
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 'bold', color: '#f8fafc', marginTop: 6 }}>
                  Problem Solver
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                  Solve 50 problems
                </div>
              </div>
            </div>
          </div>

          {/* Skill Progress Panel */}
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
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span>Skill Progress</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {skills.map((skill) => (
                <div key={skill.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 85, fontFamily: 'var(--font-mono)', fontSize: 12, color: '#e2e8f0' }}>
                    {skill.label}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 10,
                      background: '#090c10',
                      border: '1px solid #334155',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${skill.percent}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                        boxShadow: '0 0 8px rgba(74, 222, 128, 0.7)',
                      }}
                    />
                  </div>
                  <span style={{ width: 35, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#4ade80', fontWeight: 'bold' }}>
                    {skill.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Recent Activity (Left) + Learning Stats (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
            gap: 20,
          }}
        >
          {/* Recent Activity */}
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
                marginBottom: 14,
              }}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Recent Activity</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentActivities.map((act, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    background: '#090c10',
                    border: '1px solid #1e293b',
                    borderRadius: 5,
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span style={{ color: '#f8fafc' }}>{act.text}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ color: '#4ade80', fontWeight: 'bold' }}>+{act.xp} XP</span>
                    <span style={{ color: '#64748b', fontSize: 10 }}>{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Stats (Weekly Activity Heatmap) */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 14,
                  fontWeight: 'bold',
                  color: '#fbbf24',
                }}
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Learning Stats</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#4ade80' }}>
                This Week: <strong>5 Days Active</strong>
              </div>
            </div>

            {/* Heatmap Blocks */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 12 }}>
              {weekdays.map((w) => (
                <div key={w.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 }}>
                  <div
                    style={{
                      width: '100%',
                      height: 38,
                      background: w.active ? '#15803d' : '#1e293b',
                      border: w.active ? '1.5px solid #4ade80' : '1px solid #334155',
                      borderRadius: 4,
                      boxShadow: w.active ? '0 0 10px rgba(74, 222, 128, 0.4)' : 'none',
                    }}
                  />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#94a3b8' }}>
                    {w.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Edit Profile Modal */}
        {isEditing && (
          <div className="rpg-modal-overlay">
            <div className="rpg-modal-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: '#fbbf24', margin: 0 }}>
                  EDIT PROFILE
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                    Display Username:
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
                    Full Real Name:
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
                    Select Avatar Sprite:
                  </label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {['hero', 'wizard', 'samurai', 'hunter'].map((av) => (
                      <div
                        key={av}
                        onClick={() => setEditAvatar(av)}
                        style={{
                          width: 48,
                          height: 48,
                          background: editAvatar === av ? '#1e293b' : '#090c10',
                          border: editAvatar === av ? '2px solid #fbbf24' : '1px solid #334155',
                          borderRadius: 6,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <PixelAvatar type={av} size={36} />
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 10 }}>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn-arcade btn-arcade-brown"
                    style={{ fontSize: 9 }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-arcade btn-arcade-green"
                    style={{ fontSize: 9 }}
                  >
                    Save Changes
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
