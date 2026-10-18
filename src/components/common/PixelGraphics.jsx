import { Link, useLocation } from 'react-router-dom';
import {
  Swords,
  LayoutDashboard,
  Trophy,
  User,
  ShieldAlert,
  Settings,
} from 'lucide-react';

/**
 * 8-Bit Pixel Heart SVG
 */
export function PixelHeart({ size = 16, filled = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', display: 'inline-block' }}
    >
      {filled ? (
        <>
          <path
            d="M3 2H6V4H3V2ZM10 2H13V4H10V2ZM1 4H8V6H1V4ZM8 4H15V6H8V4ZM0 6H16V9H0V6ZM1 9H15V11H1V9ZM3 11H13V13H3V11ZM5 13H11V14H5V13ZM7 14H9V15H7V14Z"
            fill="#EF4444"
          />
          <path
            d="M2 5H5V7H2V5ZM4 3H6V5H4V3Z"
            fill="#FCA5A5"
          />
          <path
            d="M3 2H6V3H3V2ZM10 2H13V3H10V2ZM1 4H3V5H1V4ZM13 4H15V5H13V4ZM0 6H1V9H0V6ZM15 6H16V9H15V6ZM1 9H3V11H1V9ZM13 9H15V11H13V9ZM3 11H5V13H3V11ZM11 11H13V13H11V11ZM5 13H7V14H5V13ZM9 13H11V14H9V13ZM7 14H9V15H7V14Z"
            fill="#7F1D1D"
          />
        </>
      ) : (
        <path
          d="M3 2H6V3H3V2ZM10 2H13V3H10V2ZM1 4H3V5H1V4ZM13 4H15V5H13V4ZM0 6H1V9H0V6ZM15 6H16V9H15V6ZM1 9H3V11H1V9ZM13 9H15V11H13V9ZM3 11H5V13H3V11ZM11 11H13V13H11V11ZM5 13H7V14H5V13ZM9 13H11V14H9V13ZM7 14H9V15H7V14Z"
          fill="#4B5563"
        />
      )}
    </svg>
  );
}

/**
 * 8-Bit Pixel Emerald Gem SVG
 */
export function PixelGem({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', display: 'inline-block' }}
    >
      <path d="M5 2H11V4H5V2ZM3 4H13V6H3V4ZM1 6H15V10H1V6ZM3 10H13V12H3V10ZM5 12H11V14H5V12ZM7 14H9V15H7V14Z" fill="#10B981" />
      <path d="M5 4H11V6H5V4ZM3 6H7V8H3V6ZM5 8H8V10H5V8Z" fill="#6EE7B7" />
      <path d="M5 2H11V3H5V2ZM3 4H5V5H3V4ZM11 4H13V5H11V4ZM1 6H3V7H1V6ZM13 6H15V7H13V6ZM1 9H3V10H1V9ZM13 9H15V10H13V9ZM3 11H5V12H3V11ZM11 11H13V12H11V11ZM5 13H7V14H5V13ZM9 13H11V14H9V13ZM7 14H9V15H7V14Z" fill="#064E3B" />
    </svg>
  );
}

/**
 * 8-Bit Burning Dungeon Torch
 */
export function PixelTorch({ size = 36 }) {
  return (
    <div className="flex flex-col items-center select-none" style={{ width: size }}>
      {/* Animated flame */}
      <svg
        className="torch-flame"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Outer flame */}
        <path
          d="M10 2H14V5H16V9H17V15H15V18H9V15H7V9H8V5H10V2Z"
          fill="#F97316"
        />
        {/* Inner flame */}
        <path
          d="M11 5H13V7H14V11H15V14H9V11H10V7H11V5Z"
          fill="#FBBF24"
        />
        {/* Core hot flame */}
        <path
          d="M11 9H13V13H11V9Z"
          fill="#FEF08A"
        />
      </svg>
      {/* Sconce & holder */}
      <div
        style={{
          width: Math.max(12, Math.floor(size * 0.45)),
          height: 14,
          background: 'linear-gradient(180deg, #573318 0%, #2b1607 100%)',
          border: '2px solid #854d0e',
          borderRadius: 2,
          boxShadow: '0 3px 0 #0f0803',
          marginTop: -4,
        }}
      />
    </div>
  );
}

/**
 * 8-Bit Pixel Character Avatar
 */
export function PixelAvatar({ type = 'hero', size = 48 }) {
  if (type === 'hero') {
    // Green Cap Elf Warrior (DevNinja)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Green cap */}
        <path d="M7 2H17V5H19V8H21V10H19V8H17V5H7V7H5V10H7V11H17V8H19V5H17V2Z" fill="#15803D" />
        <path d="M9 3H15V5H9V3Z" fill="#22C55E" />
        {/* Face */}
        <path d="M6 10H18V16H6V10Z" fill="#FDE047" />
        {/* Eyes */}
        <rect x="8" y="11" width="2" height="3" fill="#1F2937" />
        <rect x="14" y="11" width="2" height="3" fill="#1F2937" />
        {/* Hair / bangs */}
        <path d="M6 9H18V10H16V11H14V10H10V11H8V10H6V9Z" fill="#854D0E" />
        {/* Tunic / Body */}
        <path d="M6 16H18V21H6V16Z" fill="#15803D" />
        {/* Belt */}
        <path d="M6 18H18V19H6V18Z" fill="#78350F" />
        <rect x="11" y="18" width="2" height="1" fill="#FACC15" />
        {/* Boots */}
        <rect x="7" y="21" width="3" height="3" fill="#582900" />
        <rect x="14" y="21" width="3" height="3" fill="#582900" />
      </svg>
    );
  }

  // Wizard Avatar (CodeMaster_09)
  if (type === 'wizard') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M10 2H14V5H16V8H18V10H6V8H8V5H10V2Z" fill="#4338CA" />
        <path d="M4 10H20V12H4V10Z" fill="#6366F1" />
        <rect x="7" y="12" width="10" height="4" fill="#FDE047" />
        <rect x="9" y="13" width="2" height="2" fill="#1E1B4B" />
        <rect x="13" y="13" width="2" height="2" fill="#1E1B4B" />
        {/* Long White Beard */}
        <path d="M6 16H18V19H16V21H8V19H6V16Z" fill="#F3F4F6" />
        <path d="M5 21H19V24H5V21Z" fill="#312E81" />
      </svg>
    );
  }

  // Generic Ninja / Samurai Avatar
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated' }}
    >
      <rect x="6" y="4" width="12" height="12" fill="#1F2937" />
      <rect x="5" y="8" width="14" height="4" fill="#DC2626" />
      <rect x="7" y="9" width="10" height="2" fill="#FDE047" />
      <rect x="9" y="9" width="2" height="2" fill="#111827" />
      <rect x="13" y="9" width="2" height="2" fill="#111827" />
      <rect x="6" y="16" width="12" height="6" fill="#374151" />
    </svg>
  );
}

export function PixelTreasureChest({ size = 72, isOpen = false }) {
  return (
    <div className="flex flex-col items-center treasure-chest-glow select-none">
      <svg
        width={size}
        height={size * 0.75}
        viewBox="0 0 32 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ imageRendering: 'pixelated' }}
      >
        {isOpen && (
          <>
            <circle cx="12" cy="5" r="1.5" fill="#FEF08A" />
            <circle cx="16" cy="3" r="2" fill="#FBBF24" />
            <circle cx="20" cy="5" r="1.5" fill="#FEF08A" />
          </>
        )}
        {/* Lid Top */}
        <rect x="4" y="2" width="24" height="4" fill="#A16207" />
        <rect x="6" y="3" width="20" height="2" fill="#CA8A04" />
        {/* Lid Bands */}
        <rect x="4" y="6" width="24" height="4" fill="#78350F" />
        <rect x="8" y="2" width="3" height="8" fill="#FBBF24" />
        <rect x="21" y="2" width="3" height="8" fill="#FBBF24" />
        {/* Chest Body */}
        <rect x="3" y="10" width="26" height="12" fill="#582408" />
        <rect x="3" y="10" width="26" height="2" fill="#3E1905" />
        {/* Gold Trim Corner Brackets */}
        <rect x="3" y="10" width="4" height="12" fill="#D97706" />
        <rect x="25" y="10" width="4" height="12" fill="#D97706" />
        <rect x="8" y="10" width="3" height="12" fill="#FBBF24" />
        <rect x="21" y="10" width="3" height="12" fill="#FBBF24" />
        {/* Keyhole / Blue Lock Jewel */}
        <rect x="14" y="10" width="4" height="5" fill="#1E3A8A" />
        <rect x="15" y="11" width="2" height="3" fill="#60A5FA" />
        {/* Rivets */}
        <rect x="4" y="12" width="2" height="2" fill="#FEF08A" />
        <rect x="26" y="12" width="2" height="2" fill="#FEF08A" />
        <rect x="4" y="18" width="2" height="2" fill="#FEF08A" />
        <rect x="26" y="18" width="2" height="2" fill="#FEF08A" />
      </svg>
    </div>
  );
}

/**
 * 8-Bit Pixel Fortress Castle Silhouette
 */
export function PixelCastle({ size = 80 }) {
  return (
    <svg
      width={size}
      height={size * 0.75}
      viewBox="0 0 40 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', opacity: 0.85 }}
    >
      {/* Turrets */}
      <rect x="2" y="4" width="8" height="26" fill="#374151" />
      <rect x="2" y="2" width="2" height="3" fill="#4B5563" />
      <rect x="5" y="2" width="2" height="3" fill="#4B5563" />
      <rect x="8" y="2" width="2" height="3" fill="#4B5563" />
      {/* Right Turret */}
      <rect x="30" y="4" width="8" height="26" fill="#374151" />
      <rect x="30" y="2" width="2" height="3" fill="#4B5563" />
      <rect x="33" y="2" width="2" height="3" fill="#4B5563" />
      <rect x="36" y="2" width="2" height="3" fill="#4B5563" />
      {/* Center Keep */}
      <rect x="10" y="10" width="20" height="20" fill="#1F2937" />
      <rect x="12" y="6" width="16" height="4" fill="#374151" />
      {/* Gate */}
      <path d="M16 20H24V30H16V20Z" fill="#111827" />
      <path d="M16 20C16 18 24 18 24 20" stroke="#4B5563" strokeWidth="2" />
      {/* Flags on Turrets */}
      <path d="M5 0V3H2L5 0Z" fill="#DC2626" />
      <path d="M35 0V3H32L35 0Z" fill="#DC2626" />
    </svg>
  );
}

/**
 * Top Status Bar Component (as seen across all screens in reference image)
 */
export function ArcadeTopBar({
  hearts = 5,
  level = 12,
  currentXp = 2450,
  maxXp = 3000,
  gems = 128,
  onSettingsClick,
}) {
  const xpPercent = Math.min(100, Math.round((currentXp / maxXp) * 100));

  return (
    <header className="arcade-status-bar">
      {/* Left: Hearts */}
      <div className="flex items-center gap-1.5">
        {[...Array(5)].map((_, i) => (
          <PixelHeart key={i} size={18} filled={i < hearts} />
        ))}
      </div>

      {/* Center: Level & XP Bar */}
      <div className="flex items-center gap-3">
        <span className="font-bold text-amber-300 text-xs tracking-wider" style={{ fontFamily: 'var(--font-pixel)' }}>
          Lvl. {level}
        </span>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center justify-between text-[9px] text-emerald-400 font-mono">
            <span>XP: {currentXp}/{maxXp}</span>
          </div>
          <div className="w-32 md:w-48 arcade-progress-bar">
            <div className="arcade-progress-fill" style={{ width: `${xpPercent}%` }} />
          </div>
        </div>
      </div>

      {/* Right: Gems & Settings */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-950/70 border border-emerald-600/50 rounded shadow-inner">
          <PixelGem size={16} />
          <span className="font-bold text-emerald-300 text-xs font-mono">{gems}</span>
        </div>
        <button
          type="button"
          onClick={onSettingsClick}
          className="text-stone-400 hover:text-amber-300 transition-colors p-1"
          title="Game Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

/**
 * Left Arcade Sidebar (Vertical Menu on Kiosk/Home)
 */
export function ArcadeSidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const navLinks = [
    { label: 'ARENA', path: '/coding', icon: Swords },
    { label: 'DASHBOARD', path: '/dashboard', icon: LayoutDashboard },
    { label: 'LEADERBOARD', path: '/leaderboard', icon: Trophy },
    { label: 'PROFILE', path: '/dashboard', icon: User },
    { label: 'ADMIN', path: '/admin', icon: ShieldAlert },
  ];

  return (
    <aside className="flex flex-col gap-2.5 select-none">
      {navLinks.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.path === '/coding'
            ? currentPath.startsWith('/coding')
            : currentPath === item.path;

        return (
          <Link
            key={item.label}
            to={item.path}
            className={`arcade-nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon className="w-5 h-5 mb-1.5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </aside>
  );
}
