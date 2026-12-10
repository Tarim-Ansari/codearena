import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import { BannerFlag, PixelTopicIcon } from '../../components/common/PixelGraphics';
import { DEMO_QUESTIONS } from '../../data/demo/demoQuestions';
import { useDemo } from '../../context/DemoContext';
import {
  Search,
  CheckCircle2,
  Circle,
  Play,
  Star,
  FlaskConical,
  RotateCcw,
  Trophy,
  Flame,
  User,
  Award,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function DemoHub() {
  const navigate = useNavigate();
  const { student, solvedIds, unlockedAchievements, currentRank, resetDemo } = useDemo();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const topics = useMemo(() => {
    const unique = Array.from(new Set(DEMO_QUESTIONS.map((q) => q.topic)));
    return ['All', ...unique];
  }, []);

  const filteredProblems = useMemo(() => {
    return DEMO_QUESTIONS.filter((q) => {
      if (searchQuery.trim()) {
        const term = searchQuery.toLowerCase();
        const match =
          q.title.toLowerCase().includes(term) ||
          q.description.toLowerCase().includes(term) ||
          q.topic.toLowerCase().includes(term);
        if (!match) return false;
      }

      if (selectedTopic !== 'All' && q.topic !== selectedTopic) {
        return false;
      }

      if (
        selectedDifficulty !== 'All' &&
        q.difficulty !== selectedDifficulty.toUpperCase()
      ) {
        return false;
      }

      const isSolved = solvedIds.includes(q.id);
      if (selectedStatus === 'Solved' && !isSolved) return false;
      if (selectedStatus === 'Unsolved' && isSolved) return false;

      return true;
    });
  }, [searchQuery, selectedTopic, selectedDifficulty, selectedStatus, solvedIds]);

  const handleReset = () => {
    resetDemo();
  };

  const featuredProblem =
    DEMO_QUESTIONS.find((q) => !solvedIds.includes(q.id)) || DEMO_QUESTIONS[0];

  return (
    <ArcadeLayout demoConfig={{ student, onResetDemo: handleReset }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 44px' }}>
        {/* Header Banner */}
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div>
              <h2 className="rpg-banner-title">INTERACTIVE DEMO ARENA</h2>
              <div className="rpg-banner-ribbon">
                Isolated Frontend Sandbox • Monaco Editor • Simulated Judging
              </div>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Demo Mode Explanation & Reset Banner */}
        <div
          className="rpg-panel-gold"
          style={{
            padding: '14px 20px',
            marginBottom: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 260 }}>
            <div
              style={{
                width: 42,
                height: 42,
                background: '#4c1d95',
                border: '2px solid #a78bfa',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ede9fe',
                flexShrink: 0,
              }}
            >
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: 9,
                  color: '#c4b5fd',
                  marginBottom: 4,
                }}
              >
                ISOLATED DEMO MODE (NO BACKEND OR JUDGE0 REQUIRED)
              </div>
              <p style={{ margin: 0, fontSize: 12, color: '#cbd5e1', lineHeight: 1.45 }}>
                Select any challenge below to open the live Monaco Editor, write or load sample code, run
                sample tests, and earn Demo XP (+10 Easy / +20 Medium / +40 Hard). Live mode routes remain
                completely untouched.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate(`/demo/coding/${featuredProblem.id}`)}
              className="btn-arcade btn-arcade-green"
              style={{ fontSize: 9, padding: '9px 16px' }}
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Start {featuredProblem.title}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="btn-arcade btn-arcade-red"
              style={{ fontSize: 9, padding: '9px 14px' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {/* Demo Gamification Quick Stats Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div className="rpg-panel-bronze" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo XP & Level</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                {student.totalXp} XP (Lv. {student.level})
              </div>
            </div>
          </div>

          <div className="rpg-panel-bronze" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Problems Solved</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                {solvedIds.length} / {DEMO_QUESTIONS.length}
              </div>
            </div>
          </div>

          <div className="rpg-panel-bronze" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <Flame className="w-5 h-5 text-orange-400 fill-orange-500" />
            <div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo Streak</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fdba74' }}>
                {student.streak} {student.streak === 1 ? 'Day' : 'Days'}
              </div>
            </div>
          </div>

          <Link
            to="/demo/leaderboard"
            className="rpg-panel-bronze"
            style={{
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              textDecoration: 'none',
            }}
          >
            <Trophy className="w-5 h-5 text-amber-400" />
            <div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Demo Rank →</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                #{currentRank}
              </div>
            </div>
          </Link>

          <Link
            to="/demo/profile"
            className="rpg-panel-bronze"
            style={{
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              textDecoration: 'none',
            }}
          >
            <Award className="w-5 h-5 text-purple-400" />
            <div>
              <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Achievements →</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#ddd6fe' }}>
                {unlockedAchievements.length} Unlocked
              </div>
            </div>
          </Link>
        </div>

        {/* Search & Filter Panel */}
        <div
          className="rpg-panel-stone"
          style={{
            padding: '12px 18px',
            marginBottom: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search
              className="w-4 h-4 text-stone-400"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search demo problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rpg-input"
              style={{ width: '100%', paddingLeft: 36, fontSize: 12 }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Topic:
              </span>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="rpg-select"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All Topics' : t}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Difficulty:
              </span>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="rpg-select"
              >
                <option value="All">All</option>
                <option value="Easy">Easy (+10 XP)</option>
                <option value="Medium">Medium (+20 XP)</option>
                <option value="Hard">Hard (+40 XP)</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: 8, color: '#f59e0b' }}>
                Status:
              </span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rpg-select"
              >
                <option value="All">All</option>
                <option value="Solved">Solved</option>
                <option value="Unsolved">Unsolved</option>
              </select>
            </div>
          </div>
        </div>

        {/* Curated Demo Problem Cards */}
        {filteredProblems.length === 0 ? (
          <div className="rpg-panel-stone" style={{ padding: 36, textAlign: 'center', color: '#94a3b8' }}>
            No demo problems match your filters.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: 16,
            }}
          >
            {filteredProblems.map((prob) => {
              const isSolved = solvedIds.includes(prob.id);
              const diffLabel =
                prob.difficulty === 'EASY'
                  ? 'Easy'
                  : prob.difficulty === 'MEDIUM'
                  ? 'Medium'
                  : 'Hard';

              return (
                <button
                  type="button"
                  key={prob.id}
                  onClick={() => navigate(`/demo/coding/${prob.id}`)}
                  className={`rpg-panel-card ${isSolved ? 'rpg-panel-card-solved' : ''}`}
                  style={{
                    padding: 16,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 14,
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div
                        style={{
                          padding: 6,
                          background: '#0a0d12',
                          border: '1px solid #334155',
                          borderRadius: 5,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <PixelTopicIcon topic={prob.topic} size={28} />
                      </div>

                      <div>
                        <h4
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 15,
                            fontWeight: 'bold',
                            color: '#f8fafc',
                            margin: 0,
                          }}
                        >
                          {prob.title}
                        </h4>
                        <p
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: 11,
                            color: '#94a3b8',
                            margin: '3px 0 0',
                            lineHeight: 1.35,
                          }}
                        >
                          {prob.description.split('\n')[0]}
                        </p>
                      </div>
                    </div>

                    {isSolved && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    )}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid #1e293b',
                      paddingTop: 10,
                      width: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span className="badge-topic-blue">{prob.topic}</span>
                      <span
                        className={
                          diffLabel === 'Easy'
                            ? 'badge-diff-easy'
                            : diffLabel === 'Medium'
                            ? 'badge-diff-medium'
                            : 'badge-diff-hard'
                        }
                      >
                        {diffLabel}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-pixel)',
                          fontSize: 8,
                          color: '#fbbf24',
                        }}
                      >
                        ★ +{prob.xp} XP
                      </span>
                    </div>

                    {isSolved ? (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: '#4ade80',
                          fontWeight: 'bold',
                        }}
                      >
                        ✔ Solved
                      </span>
                    ) : (
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10,
                          color: '#cbd5e1',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        <Circle className="w-3 h-3 text-slate-400" />
                        Open Editor →
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Footer Navigation */}
        <div
          style={{
            marginTop: 22,
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <Link to="/demo/leaderboard" className="btn-arcade btn-arcade-gold" style={{ fontSize: 9 }}>
            <Trophy className="w-3.5 h-3.5" />
            <span>View Demo Leaderboard</span>
          </Link>
          <Link to="/demo/profile" className="btn-arcade btn-arcade-brown" style={{ fontSize: 9 }}>
            <User className="w-3.5 h-3.5" />
            <span>View Demo Profile</span>
          </Link>
        </div>
      </div>
    </ArcadeLayout>
  );
}
