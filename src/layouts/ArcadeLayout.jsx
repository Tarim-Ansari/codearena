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
} from 'lucide-react';
import '../styles/arcade.css';

export default function ArcadeLayout({
  children,
  showTorches = true,
  customBreadcrumb = null,
}) {
  const location = useLocation();
  const currentPath = location.pathname;
  const { student, isAdmin, toggleAdmin } = useStudent();

  const xpPercent = student
    ? Math.min(100, Math.round((student.totalXp / student.nextLevelXp) * 100))
    : 81;

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Arena', path: '/arena', icon: Swords },
    { label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Rewards', path: '/rewards', icon: Gift },
    { label: 'Admin', path: '/admin', icon: ShieldAlert, adminBadge: true },
  ];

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
          <Link to="/" className="rpg-brand-link">
            <CodeArenaLogo size={36} />
            <div>
              <h1 className="rpg-brand-title">CODEARENA</h1>
              <div className="rpg-brand-subtitle">• SOLVE. LEARN. CONQUER. •</div>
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
                  item.path === '/'
                    ? currentPath === '/'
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
            </nav>
          )}

          {/* Right: Player Status Badge */}
          <div className="rpg-player-badge">
            <div className="rpg-player-avatar-frame">
              <PixelAvatar type={student.avatar || 'hero'} size={32} />
            </div>
            <div className="rpg-player-info">
              <div className="rpg-player-name-row">
                <span className="rpg-player-name">{student.handle || 'DevNinja'}</span>
                <span className="rpg-player-level">Lv. {student.level || 12}</span>
              </div>
              <div className="rpg-xp-track">
                <div className="rpg-xp-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <div className="rpg-xp-text">
                {student.totalXp} / {student.nextLevelXp} XP
              </div>
            </div>

            {/* Quick Role Switcher (Student / Admin toggle for evaluator) */}
            <button
              type="button"
              onClick={toggleAdmin}
              className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-stone-700 bg-stone-900/80 text-stone-400 hover:text-amber-300 ml-1"
              title="Click to toggle Admin permissions"
            >
              {isAdmin ? 'ADMIN' : 'STUDENT'}
            </button>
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
