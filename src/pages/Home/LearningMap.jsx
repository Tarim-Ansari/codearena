import { useNavigate, Link } from 'react-router-dom';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import { FantasyWorldMap } from '../../components/common/PixelGraphics';
import {
  BookOpen,
  CheckCircle2,
  Lock,
  Clock,
  Home,
  Swords,
  Trophy,
  User,
  Sparkles,
  FlaskConical,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function LearningMap() {
  const navigate = useNavigate();

  const handleSelectTopic = (topicId) => {
    if (topicId === 'Functions' || topicId === 'Recursion' || topicId === 'Graphs') {
      // Locked region
      return;
    }
    // Navigate to Arena filtered by this topic
    navigate(`/arena?topic=${encodeURIComponent(topicId)}`);
  };

  const handleStartTodayChallenge = () => {
    // Navigate to Two Sum or daily challenge
    navigate('/coding/two-sum');
  };

  return (
    <ArcadeLayout showTorches={false}>
      <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 120px)', minHeight: 600 }}>
        {/* Interactive Fantasy World Map Canvas */}
        <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
          <FantasyWorldMap onSelectTopic={handleSelectTopic} />
        </div>

        {/* Top-Left Floating Panel: YOUR PROGRESS */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 20,
            width: 240,
            zIndex: 35,
          }}
        >
          <div className="rpg-panel-gold" style={{ padding: 14 }}>
            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                color: '#fbbf24',
                letterSpacing: 1,
                marginBottom: 10,
                textAlign: 'center',
              }}
            >
              YOUR PROGRESS
            </div>

            {/* Chapter Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div
                style={{
                  background: '#78350f',
                  border: '1px solid #d97706',
                  borderRadius: 4,
                  padding: 4,
                  color: '#fef08a',
                }}
              >
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 9, color: '#f8fafc' }}>
                  CHAPTER I
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#cbd5e1' }}>
                  THE BASICS
                </div>
              </div>
            </div>

            {/* Progress Bar 75% */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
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
                    width: '75%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                    boxShadow: '0 0 8px rgba(74, 222, 128, 0.7)',
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: '#4ade80',
                  fontWeight: 'bold',
                }}
              >
                75%
              </span>
            </div>

            {/* Status Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#86efac' }}>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span style={{ fontFamily: 'var(--font-mono)' }}>Completed (5)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#fde047' }}>
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span style={{ fontFamily: 'var(--font-mono)' }}>In Progress (1)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#94a3b8' }}>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span style={{ fontFamily: 'var(--font-mono)' }}>Locked (1)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Right Floating Panel: TODAY'S CHALLENGE */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 250,
            zIndex: 35,
          }}
        >
          <div className="rpg-panel-gold" style={{ padding: 14 }}>
            <div
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: 9,
                color: '#fbbf24',
                letterSpacing: 1,
                marginBottom: 10,
                textAlign: 'center',
              }}
            >
              TODAY'S CHALLENGE
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: '#f8fafc',
                }}
              >
                Solve 2 challenges
              </span>
            </div>

            {/* Progress 1 / 2 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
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
                    width: '50%',
                    height: '100%',
                    background: 'linear-gradient(90deg, #16a34a, #4ade80)',
                    boxShadow: '0 0 8px rgba(74, 222, 128, 0.7)',
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: '#4ade80',
                  fontWeight: 'bold',
                }}
              >
                1 / 2
              </span>
            </div>

            <button
              type="button"
              onClick={handleStartTodayChallenge}
              className="btn-arcade btn-arcade-green"
              style={{ width: '100%', fontSize: 9, padding: '8px 12px' }}
            >
              CONTINUE PRACTICE &gt;
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Medieval Navigation Dock */}
      <footer className="rpg-bottom-bar">
        <Link
          to="/"
          className="btn-arcade btn-arcade-gold"
          style={{ fontSize: 10, padding: '9px 18px' }}
        >
          <Home className="w-3.5 h-3.5" />
          <span>HOME</span>
        </Link>
        <Link
          to="/arena"
          className="btn-arcade btn-arcade-brown"
          style={{ fontSize: 10, padding: '9px 18px' }}
        >
          <Swords className="w-3.5 h-3.5 text-cyan-400" />
          <span>ARENA</span>
        </Link>
        <Link
          to="/leaderboard"
          className="btn-arcade btn-arcade-brown"
          style={{ fontSize: 10, padding: '9px 18px' }}
        >
          <Trophy className="w-3.5 h-3.5 text-amber-400" />
          <span>LEADERBOARD</span>
        </Link>
        <Link
          to="/profile"
          className="btn-arcade btn-arcade-brown"
          style={{ fontSize: 10, padding: '9px 18px' }}
        >
          <User className="w-3.5 h-3.5 text-emerald-400" />
          <span>PROFILE</span>
        </Link>
        <Link
          to="/demo"
          className="btn-arcade btn-arcade-blue"
          style={{ fontSize: 10, padding: '9px 18px' }}
          title="Open Isolated Interactive Demo Mode"
        >
          <FlaskConical className="w-3.5 h-3.5 text-purple-200" />
          <span>DEMO MODE</span>
        </Link>
      </footer>
    </ArcadeLayout>
  );
}
