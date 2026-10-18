import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PixelCastle,
} from '../../components/common/PixelGraphics';
import { getAdminMetrics } from '../../services/coding/codingService';
import {
  Users,
  ArrowLeft,
  Trophy,
  Swords,
  Bug,
  Lock,
} from 'lucide-react';
import '../../styles/arcade.css';

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    getAdminMetrics()
      .then((data) => {
        if (data) setMetrics(data);
      })
      .catch(() => {});
  }, []);

  const summary = metrics?.summary || {
    totalUsers: 1248,
    activeToday: 342,
    totalProblems: 156,
    submissions: 8328,
  };

  const activityChart = metrics?.activityChart || [
    { day: 'Mon', value: 180 },
    { day: 'Tue', value: 240 },
    { day: 'Wed', value: 210 },
    { day: 'Thu', value: 310 },
    { day: 'Fri', value: 280 },
    { day: 'Sat', value: 390 },
    { day: 'Sun', value: 342 },
  ];

  const topProblems = metrics?.topProblems || [
    { rank: 1, name: 'Two Sum', submissions: 1248 },
    { rank: 2, name: 'Reverse List', submissions: 987 },
    { rank: 3, name: 'Valid Paren', submissions: 765 },
    { rank: 4, name: 'Max Subarray', submissions: 654 },
  ];

  const recentActivity = metrics?.recentActivity || [
    { text: 'New user registered: code_newbie', time: '2m ago' },
    { text: 'New problem added: Binary Search', time: '15m ago' },
    { text: "High submissions on 'Two Sum'", time: '1h ago' },
  ];

  return (
    <div className="arcade-bg min-h-screen flex flex-col font-mono text-gray-200">
      {/* Top Header */}
      <header className="arcade-status-bar">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-300 font-mono transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>&lt; Back to Kiosk</span>
        </Link>
        <div className="text-[11px] text-amber-400 font-bold tracking-widest pixel-title">
          5. ADMIN DASHBOARD
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] text-emerald-400 font-mono">SUPERADMIN</span>
        </div>
      </header>

      {/* Main Grid Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-12 gap-6 items-start">
        {/* Left Mini-Icon Rail */}
        <div className="col-span-12 sm:col-span-1 flex sm:flex-col gap-3 justify-center items-center">
          <Link to="/leaderboard" className="p-2.5 rounded bg-[#16221c] border border-stone-700 text-amber-400 hover:bg-[#203229]" title="Leaderboard">
            <Trophy className="w-5 h-5" />
          </Link>
          <Link to="/coding" className="p-2.5 rounded bg-[#16221c] border border-stone-700 text-cyan-400 hover:bg-[#203229]" title="Arena">
            <Swords className="w-5 h-5" />
          </Link>
          <Link to="/admin" className="p-2.5 rounded bg-[#16221c] border border-stone-700 text-rose-400 hover:bg-[#203229]" title="Issues">
            <Bug className="w-5 h-5" />
          </Link>
          <Link to="/dashboard" className="p-2.5 rounded bg-[#16221c] border border-stone-700 text-emerald-400 hover:bg-[#203229]" title="Students">
            <Users className="w-5 h-5" />
          </Link>
          <div className="p-2.5 rounded bg-[#1f3529] border border-amber-500 text-amber-300" title="Security / Admin Active">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        {/* Center/Right Content Area */}
        <div className="col-span-12 sm:col-span-11 space-y-5">
          {/* Top Summary Metrics Cards */}
          <div className="pixel-panel p-4 space-y-3 bg-[#131d18]">
            <div className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
              SUMMARY
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-black/40 border border-stone-800 rounded">
                <div className="text-[9px] text-stone-400 uppercase font-mono">TOTAL USERS</div>
                <div className="text-xl md:text-2xl font-bold text-stone-100 font-mono mt-1">
                  {summary.totalUsers.toLocaleString()}
                </div>
              </div>
              <div className="p-3 bg-black/40 border border-stone-800 rounded">
                <div className="text-[9px] text-stone-400 uppercase font-mono">ACTIVE TODAY</div>
                <div className="text-xl md:text-2xl font-bold text-emerald-400 font-mono mt-1">
                  {summary.activeToday.toLocaleString()}
                </div>
              </div>
              <div className="p-3 bg-black/40 border border-stone-800 rounded">
                <div className="text-[9px] text-stone-400 uppercase font-mono">TOTAL PROBLEMS</div>
                <div className="text-xl md:text-2xl font-bold text-amber-400 font-mono mt-1">
                  {summary.totalProblems.toLocaleString()}
                </div>
              </div>
              <div className="p-3 bg-black/40 border border-stone-800 rounded">
                <div className="text-[9px] text-stone-400 uppercase font-mono">SUBMISSIONS</div>
                <div className="text-xl md:text-2xl font-bold text-cyan-400 font-mono mt-1">
                  {summary.submissions.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row: Activity Chart & Top Problems */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Activity Chart (Left 7 Cols) */}
            <div className="md:col-span-7 pixel-panel p-4 space-y-3 bg-[#131d18]">
              <div className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
                ACTIVITY CHART
              </div>
              {/* SVG Trendline Chart */}
              <div className="h-44 w-full flex flex-col justify-between pt-2">
                <div className="relative h-36 w-full border-b border-l border-stone-800">
                  {/* Horizontal Gridlines */}
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[8px] text-stone-600 pl-1 font-mono">
                    <div className="border-b border-stone-800/60 w-full">400</div>
                    <div className="border-b border-stone-800/60 w-full">300</div>
                    <div className="border-b border-stone-800/60 w-full">200</div>
                    <div className="w-full">100</div>
                  </div>

                  {/* SVG Green Polyline */}
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    {/* Area fill */}
                    <polygon
                      points="0,60 16,40 33,50 50,25 66,35 83,10 100,20 100,100 0,100"
                      fill="rgba(16, 185, 129, 0.12)"
                    />
                    {/* Line */}
                    <polyline
                      points="0,60 16,40 33,50 50,25 66,35 83,10 100,20"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="2.5"
                    />
                    {/* Data Points */}
                    <circle cx="0" cy="60" r="2" fill="#34D399" />
                    <circle cx="16" cy="40" r="2" fill="#34D399" />
                    <circle cx="33" cy="50" r="2" fill="#34D399" />
                    <circle cx="50" cy="25" r="2" fill="#34D399" />
                    <circle cx="66" cy="35" r="2" fill="#34D399" />
                    <circle cx="83" cy="10" r="2" fill="#34D399" />
                    <circle cx="100" cy="20" r="2" fill="#34D399" />
                  </svg>
                </div>

                {/* Day Labels */}
                <div className="flex justify-between px-2 pt-1 text-[10px] text-stone-400 font-mono">
                  {activityChart.map((item) => (
                    <span key={item.day}>{item.day}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Problems List (Right 5 Cols) */}
            <div className="md:col-span-5 pixel-panel p-4 space-y-3 bg-[#131d18]">
              <div className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
                TOP PROBLEMS
              </div>
              <div className="space-y-2 text-xs">
                {topProblems.map((prob) => (
                  <div key={prob.name} className="flex items-center justify-between py-1 border-b border-stone-800/60 last:border-0">
                    <span className="text-stone-300 font-mono">
                      {prob.rank}. {prob.name}
                    </span>
                    <span className="text-amber-400 font-bold font-mono">
                      {prob.submissions.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-right pt-1">
                <Link to="/coding" className="text-[10px] text-stone-400 hover:text-amber-300 font-mono">
                  VIEW ALL &gt;
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Row: Recent Activity & System Status */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            {/* Recent Activity (Left 7 Cols) */}
            <div className="md:col-span-7 pixel-panel p-4 space-y-2.5 bg-[#131d18]">
              <div className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
                RECENT ACTIVITY
              </div>
              <div className="space-y-2 text-xs">
                {recentActivity.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-1 border-b border-stone-800/60 last:border-0">
                    <span className="text-stone-300 font-mono">{item.text}</span>
                    <span className="text-stone-500 text-[10px] font-mono">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status & Pixel Castle (Right 5 Cols) */}
            <div className="md:col-span-5 pixel-panel p-4 space-y-3 bg-[#131d18] relative overflow-hidden">
              <div className="text-[9px] uppercase tracking-widest text-stone-400 font-bold pixel-title">
                SYSTEM STATUS
              </div>

              <div className="space-y-2 z-10 relative">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    All Systems Operational
                  </span>
                </div>
                <div className="text-[10px] text-stone-400 font-mono">
                  Engine: <span className="text-amber-300 uppercase">Demo Simulation Adapter</span>
                </div>
                <div className="text-[10px] text-stone-400 font-mono">
                  Persistence: <span className="text-cyan-300">SQLite (WAL Mode)</span>
                </div>
              </div>

              {/* Castle Fortress Graphic */}
              <div className="pt-2 flex justify-end">
                <PixelCastle size={90} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
