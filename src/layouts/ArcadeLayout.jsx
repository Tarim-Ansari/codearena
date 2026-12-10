import { Link, useLocation } from 'react-router-dom';
import {
  CodeArenaLogo,
  PixelTorch,
  IvyCorner,
  PixelAvatar,
} from '../components/common/PixelGraphics';
import { useStudent } from '../context/StudentContext';
import {
  Home,
  Swords,
  Trophy,
  User,
  Gift,
  ShieldAlert,
  FlaskConical,
  RotateCcw,
  LogOut,
} from 'lucide-react';
import '../styles/arcade.css';

export default function ArcadeLayout({
  children,
  showTorches = true,
  customBreadcrumb = null,
  demoConfig = null,
}) {
  const location = useLocation();
  const currentPath = location.pathname;
  const { student: liveStudent, isAdmin, toggleAdmin } = useStudent();

  const isDemo = Boolean(demoConfig);
  const activeStudent = isDemo ? demoConfig.student : liveStudent;

  const xpNumerator = isDemo
    ? activeStudent.totalXp - (activeStudent.currentLevelFloor || 0)
    : activeStudent.totalXp;
  const xpDenominator = isDemo
    ? Math.max(1, (activeStudent.nextLevelXp || 30) - (activeStudent.currentLevelFloor || 0))
    : activeStudent.nextLevelXp || 3000;

  const xpPercent = activeStudent
    ? Math.min(100, Math.round((xpNumerator / xpDenominator) * 100))
    : 0;

  const liveNavItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Arena', path: '/arena', icon: Swords },
    { label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Rewards', path: '/rewards', icon: Gift },
    { label: 'Admin', path: '/admin', icon: ShieldAlert, adminBadge: true },
  ];

  const demoNavItems = [
    { label: 'Demo Arena', path: '/demo', icon: Swords, exact: true },
    { label: 'Leaderboard', path: '/demo/leaderboard', icon: Trophy },
    { label: 'Profile', path: '/demo/profile', icon: User },
    { label: 'Live Site', path: '/', icon: LogOut, exact: true },
  ];

  const navItems = isDemo ? demoNavItems : liveNavItems;

  return (
    <div className="rpg-viewport">
      {/* Top Ivy Corners */}
      <IvyCorner size={80} side="left" />
      <IvyCorner size={80} side="right" />

      {/* Wall Torches */}
      {showTorches && (
        <>
          <div className="rpg-wall-torch left">
            <PixelTorch size={46} />
          </div>
          <div className="rpg-wall-torch right">
            <PixelTorch size={46} />
          </div>
        </>
      )}

      {/* Top Stone Cornice & Master Navigation Bar */}
      <header className="rpg-top-cornice">
        <div className="rpg-nav-bar">
          {/* Brand Logo & Title */}
          <Link to={isDemo ? '/demo' : '/'} className="rpg-brand-link">
            <CodeArenaLogo size={36} />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <h1 className="rpg-brand-title">CODEARENA</h1>
                {isDemo && (
                  <span
                    style={{
                      fontFamily: 'var(--font-pixel)',
                      fontSize: 7,
                      padding: '2px 6px',
                      background: '#5b21b6',
                      border: '1px solid #a78bfa',
                      color: '#f5f3ff',
                      borderRadius: 3,
                    }}
                  >
                    DEMO
                  </span>
                )}
              </div>
              <div className="rpg-brand-subtitle">
                {isDemo ? '• INTERACTIVE DEMO SANDBOX •' : '• SOLVE. LEARN. CONQUER. •'}
              </div>
            </div>
          </Link>

          {/* Center Navigation Tabs or Custom Breadcrumb */}
          {customBreadcrumb ? (
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              {customBreadcrumb}
            </div>
          ) : (
            <nav className="rpg-nav-tabs">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.exact || item.path === '/'
                    ? currentPath === item.path
                    : currentPath.startsWith(item.path);

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`rpg-nav-tab ${isActive ? (item.adminBadge ? 'active-green' : 'active') : ''}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {!isDemo && (
                <Link
                  to="/demo"
                  className="rpg-nav-tab"
                  style={{
                    borderColor: '#7c3aed',
                    background: 'rgba(91, 33, 182, 0.35)',
                    color: '#ddd6fe',
                  }}
                  title="Launch isolated interactive Demo Mode (no backend required)"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-purple-300" />
                  <span>Demo Mode</span>
                </Link>
              )}
            </nav>
          )}

          {/* Right: Player Status Badge */}
          <div className="rpg-player-badge">
            <div className="rpg-player-avatar-frame">
              <PixelAvatar type={activeStudent.avatar || 'hero'} size={32} />
            </div>
            <div className="rpg-player-info">
              <div className="rpg-player-name-row">
                <span className="rpg-player-name">{activeStudent.handle || 'DevNinja'}</span>
                <span className="rpg-player-level">Lv. {activeStudent.level || 1}</span>
              </div>
              <div className="rpg-xp-track">
                <div className="rpg-xp-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <div className="rpg-xp-text">
                {activeStudent.totalXp} / {activeStudent.nextLevelXp} XP
              </div>
            </div>

            {isDemo ? (
              demoConfig.onResetDemo && (
                <button
                  type="button"
                  onClick={demoConfig.onResetDemo}
                  className="text-[9px] font-mono px-2 py-1 rounded border border-rose-700/70 bg-rose-950/60 text-rose-200 hover:bg-rose-900/80 ml-1"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
                  title="Reset Demo XP, Streak, Achievements & History"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )
            ) : (
              /* Quick Role Switcher (Student / Admin toggle for evaluator) */
              <button
                type="button"
                onClick={toggleAdmin}
                className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900/80 text-stone-400 hover:text-amber-300 ml-1"
                title="Click to toggle Admin permissions"
              >
                {isAdmin ? 'ADMIN' : 'STUDENT'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ minHeight: 'calc(100vh - 70px)', position: 'relative', zIndex: 10 }}>
        {children}
      </main>
    </div>
  );
}
