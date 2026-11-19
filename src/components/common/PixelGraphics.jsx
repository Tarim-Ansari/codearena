import { useState } from 'react';

/**
 * CodeArena Shield Crest Logo
 */
export function CodeArenaLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', flexShrink: 0 }}
    >
      {/* Outer Gold Laurel & Shield Rim */}
      <path
        d="M18 2L30 7V17C30 25 24 31 18 34C12 31 6 25 6 17V7L18 2Z"
        fill="#B45309"
        stroke="#F59E0B"
        strokeWidth="2"
      />
      {/* Inner Blue Shield Field */}
      <path
        d="M18 5L27 9V17C27 23.5 22.5 28.5 18 31C13.5 28.5 9 23.5 9 17V9L18 5Z"
        fill="#1E3A8A"
        stroke="#3B82F6"
        strokeWidth="1.5"
      />
      {/* Golden Code Brackets </> in Center */}
      <path
        d="M14 13L10 18L14 23M22 13L26 18L22 23M19 12L17 24"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Hanging Dungeon Wall Torch with Animated Flame
 */
export function PixelTorch({ size = 48 }) {
  return (
    <div style={{ width: size, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Flame */}
      <svg
        className="flame-anim"
        width={size}
        height={size * 0.75}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M10 2H14V5H16V9H18V15H15V18H9V15H6V9H8V5H10V2Z" fill="#EA580C" />
        <path d="M11 5H13V7H15V11H16V14H8V11H9V7H11V5Z" fill="#F59E0B" />
        <path d="M11 9H13V13H11V9Z" fill="#FEF08A" />
      </svg>
      {/* Sconce Bracket */}
      <div
        style={{
          width: Math.max(14, Math.floor(size * 0.45)),
          height: 16,
          background: 'linear-gradient(180deg, #78350f 0%, #451a03 100%)',
          border: '2px solid #b45309',
          borderRadius: 3,
          boxShadow: '0 4px 0 #1c0a02',
          marginTop: -4,
        }}
      />
    </div>
  );
}

/**
 * Corner Ivy Foliage for Stone Frame
 */
export function IvyCorner({ size = 70, side = 'left' }) {
  return (
    <svg
      className={`rpg-ivy-corner ${side}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      style={{ imageRendering: 'pixelated' }}
    >
      <rect x="0" y="0" width="24" height="6" fill="#15803D" />
      <rect x="0" y="6" width="18" height="6" fill="#166534" />
      <rect x="24" y="0" width="16" height="4" fill="#22C55E" />
      <rect x="0" y="12" width="12" height="12" fill="#15803D" />
      <rect x="4" y="24" width="8" height="14" fill="#166534" />
      <rect x="12" y="12" width="8" height="8" fill="#4ADE80" />
      <rect x="6" y="38" width="6" height="12" fill="#14532D" />
      <rect x="8" y="50" width="4" height="6" fill="#22C55E" />
      <circle cx="10" cy="16" r="3" fill="#86EFAC" />
      <circle cx="6" cy="30" r="2.5" fill="#86EFAC" />
    </svg>
  );
}

/**
 * Hanging Purple Pennant with </>
 */
export function BannerFlag({ width = 42, height = 54 }) {
  return (
    <div className="rpg-pennant" style={{ width, height }}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 42 54"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Flag Body with V-notch */}
        <polygon
          points="2,2 40,2 40,46 21,52 2,46"
          fill="#581C87"
          stroke="#C084FC"
          strokeWidth="2"
        />
        {/* Inner Gold Inset */}
        <polygon
          points="6,6 36,6 36,42 21,47 6,42"
          fill="#3B0764"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
        {/* Bracket code logo */}
        <path
          d="M15 18L10 24L15 30M27 18L32 24L27 30M23 16L19 32"
          stroke="#FDE047"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
}

/**
 * Golden Laurel Wreath for Headers
 */
export function LaurelWreath({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{ imageRendering: 'pixelated' }}
    >
      <circle cx="8" cy="10" r="3" fill="#FBBF24" />
      <circle cx="6" cy="16" r="3.5" fill="#F59E0B" />
      <circle cx="8" cy="22" r="3" fill="#D97706" />
      <circle cx="24" cy="10" r="3" fill="#FBBF24" />
      <circle cx="26" cy="16" r="3.5" fill="#F59E0B" />
      <circle cx="24" cy="22" r="3" fill="#D97706" />
      <path d="M10 24C12 27 20 27 22 24" stroke="#F59E0B" strokeWidth="2.5" />
    </svg>
  );
}

/**
 * 8-Bit Pixel Character Avatars
 */
export function PixelAvatar({ type = 'hero', size = 44 }) {
  // 1. DevNinja - Green hooded elf warrior
  if (type === 'hero' || type === 'warrior') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M7 2H17V5H19V8H21V10H19V8H17V5H7V7H5V10H7V11H17V8H19V5H17V2Z" fill="#15803D" />
        <path d="M9 3H15V5H9V3Z" fill="#22C55E" />
        <rect x="6" y="10" width="12" height="6" fill="#FDE047" />
        <rect x="8" y="11" width="2" height="3" fill="#1F2937" />
        <rect x="14" y="11" width="2" height="3" fill="#1F2937" />
        <path d="M6 9H18V10H16V11H14V10H10V11H8V10H6V9Z" fill="#854D0E" />
        <rect x="6" y="16" width="12" height="5" fill="#15803D" />
        <rect x="6" y="18" width="12" height="1" fill="#78350F" />
        <rect x="11" y="18" width="2" height="1" fill="#FACC15" />
      </svg>
    );
  }

  // 2. CodeMaster_09 - Wizard with crown & beard
  if (type === 'wizard' || type === 'king') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        {/* Golden Crown */}
        <polygon points="6,3 8,6 12,2 16,6 18,3 18,7 6,7" fill="#FBBF24" />
        {/* Hair / Face */}
        <rect x="6" y="7" width="12" height="7" fill="#FDE047" />
        <rect x="8" y="9" width="2" height="2" fill="#1E1B4B" />
        <rect x="14" y="9" width="2" height="2" fill="#1E1B4B" />
        <rect x="6" y="7" width="12" height="2" fill="#B45309" />
        {/* Red Royal Robe */}
        <rect x="5" y="14" width="14" height="8" fill="#B91C1C" />
        <rect x="10" y="14" width="4" height="8" fill="#FBBF24" />
      </svg>
    );
  }

  // 3. syntax_samurai - Blue hooded ninja
  if (type === 'samurai' || type === 'blue') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M6 3H18V8H20V14H18V16H6V14H4V8H6V3Z" fill="#1D4ED8" />
        <rect x="7" y="8" width="10" height="4" fill="#FDE047" />
        <rect x="8" y="9" width="2" height="2" fill="#0F172A" />
        <rect x="14" y="9" width="2" height="2" fill="#0F172A" />
        <rect x="6" y="12" width="12" height="4" fill="#1E3A8A" />
        <rect x="5" y="16" width="14" height="6" fill="#1D4ED8" />
      </svg>
    );
  }

  // 4. bug_hunter - Brown hooded scout
  if (type === 'hunter' || type === 'brown') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M6 3H18V8H20V14H18V16H6V14H4V8H6V3Z" fill="#78350F" />
        <rect x="7" y="8" width="10" height="4" fill="#FDE047" />
        <rect x="8" y="9" width="2" height="2" fill="#1F2937" />
        <rect x="14" y="9" width="2" height="2" fill="#1F2937" />
        <rect x="6" y="12" width="12" height="3" fill="#92400E" />
        <rect x="5" y="15" width="14" height="7" fill="#582408" />
      </svg>
    );
  }

  // 5. Admin - Cloaked system administrator
  if (type === 'admin') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        style={{ imageRendering: 'pixelated' }}
      >
        <path d="M6 2H18V7H20V14H18V16H6V14H4V7H6V2Z" fill="#4B5563" />
        <rect x="7" y="7" width="10" height="4" fill="#FDE047" />
        <rect x="8" y="8" width="2" height="2" fill="#111827" />
        <rect x="14" y="8" width="2" height="2" fill="#111827" />
        <rect x="5" y="14" width="14" height="8" fill="#1F2937" />
        <circle cx="12" cy="17" r="1.5" fill="#F59E0B" />
      </svg>
    );
  }

  // 6. Generic hooded character (red, purple, etc.)
  const hoodColor = type === 'red' ? '#DC2626' : type === 'purple' ? '#7C3AED' : '#059669';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ imageRendering: 'pixelated' }}
    >
      <path d="M6 3H18V8H20V14H18V16H6V14H4V8H6V3Z" fill={hoodColor} />
      <rect x="7" y="8" width="10" height="4" fill="#FDE047" />
      <rect x="8" y="9" width="2" height="2" fill="#1F2937" />
      <rect x="14" y="9" width="2" height="2" fill="#1F2937" />
      <rect x="5" y="16" width="14" height="6" fill="#1E293B" />
    </svg>
  );
}

/**
 * Pixel DSA Topic Icons
 */
export function PixelTopicIcon({ topic = 'arrays', size = 28 }) {
  const norm = String(topic).toLowerCase();

  // Arrays (3 Server Database blocks)
  if (norm.includes('array')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
        <rect x="4" y="3" width="16" height="5" rx="1" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
        <circle cx="7" cy="5.5" r="1" fill="#93C5FD" />
        <rect x="4" y="10" width="16" height="5" rx="1" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
        <circle cx="7" cy="12.5" r="1" fill="#93C5FD" />
        <rect x="4" y="17" width="16" height="5" rx="1" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
        <circle cx="7" cy="19.5" r="1" fill="#93C5FD" />
      </svg>
    );
  }

  // Strings / Parentheses
  if (norm.includes('string') || norm.includes('paren')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
        <path d="M8 5C5 8 5 16 8 19" stroke="#C084FC" strokeWidth="3" strokeLinecap="round" />
        <path d="M16 5C19 8 19 16 16 19" stroke="#C084FC" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // Linked Lists (Golden chain links)
  if (norm.includes('link')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
        <rect x="4" y="10" width="8" height="4" rx="2" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        <rect x="12" y="10" width="8" height="4" rx="2" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        <line x1="10" y1="12" x2="14" y2="12" stroke="#FBBF24" strokeWidth="2" />
      </svg>
    );
  }

  // Graphs / Island
  if (norm.includes('graph') || norm.includes('island')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
        <circle cx="6" cy="6" r="3" fill="#8B5CF6" stroke="#C4B5FD" strokeWidth="1.5" />
        <circle cx="18" cy="6" r="3" fill="#8B5CF6" stroke="#C4B5FD" strokeWidth="1.5" />
        <circle cx="12" cy="18" r="3" fill="#8B5CF6" stroke="#C4B5FD" strokeWidth="1.5" />
        <line x1="8" y1="8" x2="16" y2="8" stroke="#A78BFA" strokeWidth="2" />
        <line x1="8" y1="8" x2="11" y2="16" stroke="#A78BFA" strokeWidth="2" />
        <line x1="16" y1="8" x2="13" y2="16" stroke="#A78BFA" strokeWidth="2" />
      </svg>
    );
  }

  // Dynamic Programming (Staircase)
  if (norm.includes('dynamic') || norm.includes('stair') || norm.includes('dp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
        <rect x="3" y="16" width="6" height="6" fill="#D97706" stroke="#FDE047" strokeWidth="1.5" />
        <rect x="9" y="11" width="6" height="11" fill="#D97706" stroke="#FDE047" strokeWidth="1.5" />
        <rect x="15" y="6" width="6" height="16" fill="#D97706" stroke="#FDE047" strokeWidth="1.5" />
      </svg>
    );
  }

  // Default Magnifying Glass / Search
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ imageRendering: 'pixelated' }}>
      <circle cx="10" cy="10" r="6" stroke="#60A5FA" strokeWidth="2.5" />
      <line x1="15" y1="15" x2="21" y2="21" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Pixel Achievement Badges
 */
export function PixelAchievementBadge({ code = 'first-solve', size = 56 }) {
  if (code === 'first-solve') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        <polygon points="18,3 30,8 30,22 18,33 6,22 6,8" fill="#B45309" stroke="#F59E0B" strokeWidth="2" />
        <path d="M14 13L10 18L14 23M22 13L26 18L22 23" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="square" />
      </svg>
    );
  }

  if (code === 'array-apprentice') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        <polygon points="18,3 30,8 30,22 18,33 6,22 6,8" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
        <path d="M12 14H18V22H12V14ZM18 14H24V22H18V14Z" fill="#FDE047" />
        <line x1="18" y1="14" x2="18" y2="22" stroke="#78350F" strokeWidth="1.5" />
      </svg>
    );
  }

  if (code === 'streak') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        <polygon points="18,3 30,8 30,22 18,33 6,22 6,8" fill="#78350F" stroke="#D97706" strokeWidth="2" />
        <path d="M18 10C16 14 13 16 13 19C13 22 15 24 18 24C21 24 23 22 23 19C23 16 20 14 18 10Z" fill="#F97316" stroke="#FEF08A" strokeWidth="1" />
      </svg>
    );
  }

  // Problem solver (trophy)
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" style={{ imageRendering: 'pixelated' }}>
      <polygon points="18,3 30,8 30,22 18,33 6,22 6,8" fill="#581C87" stroke="#A855F7" strokeWidth="2" />
      <path d="M13 12H23V17C23 19.5 20.5 21 18 21C15.5 21 13 19.5 13 17V12Z" fill="#FBBF24" />
      <rect x="17" y="21" width="2" height="4" fill="#FBBF24" />
      <rect x="14" y="25" width="8" height="2" fill="#FBBF24" />
    </svg>
  );
}

/**
 * Pixel Rewards Items Artwork
 */
export function PixelRewardGraphic({ itemId = 'stationery', size = 80 }) {
  if (itemId === 'stationery') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 48 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        {/* Blue Notebook */}
        <rect x="22" y="6" width="22" height="26" rx="2" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
        <line x1="26" y1="12" x2="38" y2="12" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="26" y1="16" x2="38" y2="16" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="26" y1="20" x2="34" y2="20" stroke="#93C5FD" strokeWidth="1.5" />
        {/* Purple Pen Cup with Pencils */}
        <rect x="6" y="16" width="14" height="16" fill="#7C3AED" stroke="#A78BFA" strokeWidth="1.5" />
        <text x="9" y="28" fill="#FDE047" fontSize="8" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
        {/* Yellow Pencils */}
        <polygon points="8,16 10,8 12,16" fill="#FBBF24" />
        <polygon points="12,16 14,6 16,16" fill="#FBBF24" />
      </svg>
    );
  }

  if (itemId === 'snack') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 48 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        {/* Orange Chips Bag */}
        <polygon points="8,6 24,6 22,30 10,30" fill="#EA580C" stroke="#FB923C" strokeWidth="1.5" />
        <circle cx="16" cy="18" r="4" fill="#FDE047" />
        {/* Chocolate Bar */}
        <rect x="26" y="10" width="16" height="20" fill="#582408" stroke="#78350F" strokeWidth="1.5" />
        <rect x="26" y="10" width="16" height="10" fill="#7C3AED" />
        <text x="28" y="17" fill="#FDE047" fontSize="6" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
      </svg>
    );
  }

  if (itemId === 'stickers') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 48 36" fill="none" style={{ imageRendering: 'pixelated' }}>
        {/* Sticker 1 */}
        <rect x="6" y="6" width="20" height="24" rx="3" fill="#6B21A8" stroke="#C084FC" strokeWidth="2" />
        <text x="9" y="21" fill="#FDE047" fontSize="8" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
        {/* Sticker 2 with DevNinja */}
        <rect x="22" y="8" width="20" height="24" rx="3" fill="#581C87" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="32" cy="18" r="6" fill="#15803D" />
        <rect x="30" y="16" width="4" height="3" fill="#FDE047" />
      </svg>
    );
  }

  // College Merchandise (Hoodie & Mug)
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 48 36" fill="none" style={{ imageRendering: 'pixelated' }}>
      {/* Purple Hoodie */}
      <polygon points="14,8 26,8 32,16 28,30 12,30 8,16" fill="#4C1D95" stroke="#7C3AED" strokeWidth="1.5" />
      <text x="16" y="22" fill="#FDE047" fontSize="8" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
      {/* White Mug */}
      <rect x="32" y="16" width="10" height="12" rx="2" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
      <path d="M42 19H45V24H42" stroke="#94A3B8" strokeWidth="1.5" />
      <text x="34" y="24" fill="#6D28D9" fontSize="6" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
    </svg>
  );
}

/**
 * Master Interactive Fantasy World Map
 * Matches media_1795115393670_1beff3fa.jpg
 */
export function FantasyWorldMap({ onSelectTopic }) {
  const [hoveredNode, setHoveredNode] = useState(null);

  const regions = [
    {
      id: 'Arrays',
      title: 'Arrays',
      status: 'Completed',
      statusClass: 'status-completed',
      x: 270,
      y: 190,
      badge: 'Completed',
      icon: 'check',
    },
    {
      id: 'Loops',
      title: 'Loops',
      status: 'In Progress',
      statusClass: 'status-progress',
      x: 480,
      y: 170,
      badge: 'In Progress',
      icon: 'dot',
    },
    {
      id: 'Functions',
      title: 'Functions',
      status: 'Locked',
      statusClass: 'status-locked',
      x: 700,
      y: 170,
      badge: 'Locked',
      icon: 'lock',
    },
    {
      id: 'Recursion',
      title: 'Recursion',
      status: 'Locked',
      statusClass: 'status-locked',
      x: 580,
      y: 280,
      badge: 'Locked',
      icon: 'lock',
    },
    {
      id: 'Stacks',
      title: 'Stacks',
      status: 'Completed',
      statusClass: 'status-completed',
      x: 330,
      y: 350,
      badge: 'Completed',
      icon: 'check',
    },
    {
      id: 'Graphs',
      title: 'Graphs',
      status: 'Locked',
      statusClass: 'status-locked',
      x: 550,
      y: 390,
      badge: 'Locked',
      icon: 'lock',
    },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 460, overflow: 'hidden' }}>
      {/* Background Pixel World Landscape */}
      <svg
        viewBox="0 0 1000 560"
        style={{ width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated' }}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Gradients for Land, Water, Lava, Snow */}
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="lavaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>
          <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <linearGradient id="desertGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ca8a04" />
          </linearGradient>
          <linearGradient id="crystalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#581c87" />
          </linearGradient>
        </defs>

        {/* 1. Base Grass Forest Terrain */}
        <rect x="0" y="0" width="1000" height="560" fill="#15803d" />

        {/* Pixel Trees Texture Clusters */}
        <g fill="#14532d">
          <circle cx="80" cy="80" r="28" />
          <circle cx="120" cy="70" r="34" />
          <circle cx="60" cy="140" r="30" />
          <circle cx="140" cy="130" r="36" />
          <circle cx="180" cy="90" r="28" />
          <circle cx="390" cy="90" r="30" />
          <circle cx="430" cy="100" r="36" />
          <circle cx="480" cy="80" r="32" />
          <circle cx="530" cy="110" r="38" />
          <circle cx="60" cy="420" r="40" />
          <circle cx="100" cy="460" r="46" />
          <circle cx="150" cy="430" r="42" />
          <circle cx="210" cy="480" r="38" />
        </g>

        {/* 2. Top-Right Snowy Mountain Biome (Functions) */}
        <polygon points="620,0 1000,0 1000,240 680,240 620,100" fill="url(#snowGrad)" />
        {/* Mountain Peaks */}
        <polygon points="680,120 740,20 800,120" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <polygon points="760,140 820,30 880,140" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        <polygon points="850,150 910,50 970,150" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        {/* Snow Castle */}
        <rect x="660" y="100" width="60" height="40" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
        <rect x="655" y="85" width="14" height="20" fill="#94a3b8" />
        <rect x="710" y="85" width="14" height="20" fill="#94a3b8" />

        {/* 3. Bottom-Right Desert Pyramid Biome */}
        <polygon points="750,230 1000,230 1000,420 700,360" fill="url(#desertGrad)" />
        {/* Stepped Egyptian Pyramid */}
        <polygon points="880,260 840,320 920,320" fill="#eab308" stroke="#a16207" strokeWidth="2" />
        <polygon points="880,260 855,300 905,300" fill="#facc15" />
        {/* Palm Trees */}
        <path d="M800,330 L800,350 M790,325 L810,325" stroke="#78350f" strokeWidth="3" />
        <circle cx="800" cy="325" r="8" fill="#15803d" />
        <path d="M950,330 L950,350" stroke="#78350f" strokeWidth="3" />
        <circle cx="950" cy="325" r="8" fill="#15803d" />

        {/* 4. Deep Bottom-Right Dark Crystal Citadel */}
        <polygon points="700,360 1000,400 1000,560 720,560" fill="#3b0764" />
        {/* Crystal Castle */}
        <polygon points="850,380 830,460 870,460" fill="url(#crystalGrad)" stroke="#e9d5ff" strokeWidth="2" />
        <polygon points="890,390 875,470 905,470" fill="url(#crystalGrad)" stroke="#e9d5ff" strokeWidth="2" />
        <polygon points="810,400 795,470 825,470" fill="url(#crystalGrad)" stroke="#e9d5ff" strokeWidth="2" />

        {/* 5. Volcanic Lava Region (Graphs) */}
        <polygon points="460,340 680,330 720,540 440,540" fill="#1f2937" />
        {/* Lava river channels */}
        <path
          d="M480,480 Q560,450 620,490 T700,480"
          stroke="url(#lavaGrad)"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
        {/* Volcano Castle */}
        <rect x="520" y="340" width="60" height="40" fill="#374151" stroke="#991b1b" strokeWidth="2" />
        <polygon points="515,340 525,320 535,340" fill="#7f1d1d" />
        <polygon points="565,340 575,320 585,340" fill="#7f1d1d" />

        {/* 6. Blue Winding River & Waterfalls (Arrays -> Sea) */}
        <path
          d="M260,160 Q280,240 290,280 T370,360 T480,380 T540,320 T620,310 T720,290"
          stroke="url(#waterGrad)"
          strokeWidth="32"
          fill="none"
        />
        {/* Waterfall at Castle */}
        <rect x="250" y="210" width="36" height="30" fill="#e0f2fe" opacity="0.9" />
        <line x1="255" y1="210" x2="255" y2="240" stroke="#bae6fd" strokeWidth="3" />
        <line x1="265" y1="210" x2="265" y2="240" stroke="#bae6fd" strokeWidth="3" />
        <line x1="275" y1="210" x2="275" y2="240" stroke="#bae6fd" strokeWidth="3" />

        {/* Stone Arch Bridge */}
        <path d="M330,370 C345,355 365,355 380,370" stroke="#475569" strokeWidth="10" fill="none" />
        <path d="M330,370 C345,355 365,355 380,370" stroke="#94a3b8" strokeWidth="4" fill="none" />

        {/* 7. Arrays Royal Blue Castle (Top-Left) */}
        <rect x="210" y="90" width="70" height="50" fill="#1e3a8a" stroke="#fbbf24" strokeWidth="3" />
        <rect x="200" y="70" width="18" height="35" fill="#1e40af" stroke="#fbbf24" strokeWidth="2" />
        <polygon points="209,55 200,70 218,70" fill="#dc2626" />
        <rect x="272" y="70" width="18" height="35" fill="#1e40af" stroke="#fbbf24" strokeWidth="2" />
        <polygon points="281,55 272,70 290,70" fill="#dc2626" />
        <rect x="235" y="115" width="20" height="25" fill="#0f172a" />

        {/* 8. Ancient Swamp Ruins / Stacks Area */}
        <rect x="300" y="320" width="8" height="24" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
        <rect x="320" y="315" width="8" height="28" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
        <rect x="340" y="325" width="8" height="20" fill="#64748b" stroke="#334155" strokeWidth="1.5" />
        <ellipse cx="280" cy="350" rx="14" ry="7" fill="#166534" />
        <ellipse cx="265" cy="365" rx="12" ry="6" fill="#166534" />

        {/* 9. Dotted Golden Adventure Paths */}
        {/* Arrays -> Loops */}
        <path d="M290,180 Q380,220 450,175" stroke="#fde047" strokeWidth="5" strokeDasharray="8 8" fill="none" />
        {/* Loops -> Functions */}
        <path d="M540,170 Q620,165 670,170" stroke="#94a3b8" strokeWidth="5" strokeDasharray="8 8" fill="none" opacity="0.6" />
        {/* Loops -> Recursion */}
        <path d="M490,200 Q510,240 550,270" stroke="#94a3b8" strokeWidth="5" strokeDasharray="8 8" fill="none" opacity="0.6" />
        {/* Arrays -> Stacks */}
        <path d="M270,220 Q290,300 320,335" stroke="#fde047" strokeWidth="5" strokeDasharray="8 8" fill="none" />
        {/* Stacks -> Graphs */}
        <path d="M360,360 Q440,390 520,390" stroke="#94a3b8" strokeWidth="5" strokeDasharray="8 8" fill="none" opacity="0.6" />

        {/* 10. Animated Hero Sprite on the Path (DevNinja) */}
        <g transform="translate(370, 215)">
          <circle cx="16" cy="16" r="16" fill="rgba(251, 191, 36, 0.25)" />
          {/* Green Hero Sprite */}
          <rect x="8" y="4" width="16" height="8" fill="#15803d" />
          <rect x="6" y="10" width="20" height="10" fill="#fde047" />
          <rect x="9" y="12" width="3" height="3" fill="#1e293b" />
          <rect x="17" y="12" width="3" height="3" fill="#1e293b" />
          <rect x="6" y="18" width="20" height="10" fill="#16a34a" />
          {/* Sword in hand */}
          <line x1="28" y1="12" x2="38" y2="24" stroke="#e2e8f0" strokeWidth="3" />
        </g>
      </svg>

      {/* Interactive Region Badges / Signs Overlay */}
      {regions.map((reg) => {
        const isHovered = hoveredNode === reg.id;
        const isCompleted = reg.status === 'Completed';
        const isInProgress = reg.status === 'In Progress';
        const isLocked = reg.status === 'Locked';

        return (
          <div
            key={reg.id}
            onClick={() => onSelectTopic && onSelectTopic(reg.id)}
            onMouseEnter={() => setHoveredNode(reg.id)}
            onMouseLeave={() => setHoveredNode(null)}
            style={{
              position: 'absolute',
              left: `${(reg.x / 1000) * 100}%`,
              top: `${(reg.y / 560) * 100}%`,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1.08 : 1})`,
              transition: 'transform 0.15s ease',
              cursor: isLocked ? 'not-allowed' : 'pointer',
              zIndex: 30,
              userSelect: 'none',
            }}
          >
            {/* Hanging Purple Pennant */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ marginBottom: -4 }}>
                <BannerFlag width={34} height={42} />
              </div>

              {/* Wooden Sign Marker */}
              <div
                style={{
                  background: isCompleted
                    ? 'linear-gradient(180deg, #15803d 0%, #14532d 100%)'
                    : isInProgress
                    ? 'linear-gradient(180deg, #b45309 0%, #78350f 100%)'
                    : 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
                  border: isCompleted
                    ? '2px solid #4ade80'
                    : isInProgress
                    ? '2px solid #fbbf24'
                    : '2px solid #64748b',
                  borderRadius: 5,
                  padding: '5px 12px',
                  boxShadow: '0 4px 0 #000, 0 6px 12px rgba(0,0,0,0.8)',
                  textAlign: 'center',
                  minWidth: 105,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 10,
                    color: isLocked ? '#94a3b8' : '#ffffff',
                    fontWeight: 'bold',
                    letterSpacing: 0.5,
                  }}
                >
                  {reg.title}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    marginTop: 3,
                    fontFamily: 'var(--font-pixel)',
                    fontSize: 7,
                    color: isCompleted ? '#86efac' : isInProgress ? '#fde047' : '#94a3b8',
                  }}
                >
                  {isCompleted && <span>✔ Completed</span>}
                  {isInProgress && <span>● In Progress</span>}
                  {isLocked && <span>🔒 Locked</span>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
