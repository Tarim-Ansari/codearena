import { useState, useEffect } from 'react';
import ArcadeLayout from '../../layouts/ArcadeLayout';
import {
  BannerFlag,
} from '../../components/common/PixelGraphics';
import { useStudent } from '../../context/StudentContext';
import { getAdminMetrics } from '../../services/coding/codingService';
import {
  Users,
  Code2,
  Layers,
  Activity,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  Lock,
  X,
  Server,
  Radio,
} from 'lucide-react';
import '../../styles/arcade.css';

const INITIAL_PROBLEMS = [
  { id: 1, name: 'Two Sum', difficulty: 'Easy', status: 'Published' },
  { id: 2, name: 'Valid Parentheses', difficulty: 'Easy', status: 'Published' },
  { id: 3, name: 'Binary Search', difficulty: 'Medium', status: 'Published' },
  { id: 4, name: 'Graph Traversal', difficulty: 'Hard', status: 'Published' },
];

export default function AdminDashboard() {
  const { isAdmin, setIsAdmin } = useStudent();
  const [metrics, setMetrics] = useState(null);
  const [problems, setProblems] = useState(INITIAL_PROBLEMS);

  // Add/Edit Problem Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);
  const [formName, setFormName] = useState('');
  const [formDifficulty, setFormDifficulty] = useState('Easy');
  const [formStatus, setFormStatus] = useState('Published');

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

  const handleOpenAdd = () => {
    setEditingProblem(null);
    setFormName('');
    setFormDifficulty('Easy');
    setFormStatus('Published');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (prob) => {
    setEditingProblem(prob);
    setFormName(prob.name);
    setFormDifficulty(prob.difficulty);
    setFormStatus(prob.status);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      setProblems((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleSaveProblem = (e) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingProblem) {
      setProblems((prev) =>
        prev.map((p) =>
          p.id === editingProblem.id
            ? { ...p, name: formName, difficulty: formDifficulty, status: formStatus }
            : p
        )
      );
    } else {
      const newProb = {
        id: Date.now(),
        name: formName,
        difficulty: formDifficulty,
        status: formStatus,
      };
      setProblems((prev) => [...prev, newProb]);
    }
    setIsModalOpen(false);
  };

  // If not authenticated as Admin, show authentication gate
  if (!isAdmin) {
    return (
      <ArcadeLayout>
        <div style={{ maxWidth: 600, margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
          <div className="rpg-panel-gold" style={{ padding: '36px 28px' }}>
            <div
              style={{
                width: 60,
                height: 60,
                background: '#450a0a',
                border: '2px solid #ef4444',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: '#f87171',
              }}
            >
              <Lock className="w-8 h-8" />
            </div>

            <h2 style={{ fontFamily: 'var(--font-pixel)', fontSize: 14, color: '#f87171', marginBottom: 12 }}>
              ADMIN ACCESS RESTRICTED
            </h2>
            <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.6, marginBottom: 24 }}>
              This portal is reserved for campus contest administrators and department faculty.
              Click below to simulate administrator credentials.
            </p>

            <button
              type="button"
              onClick={() => setIsAdmin(true)}
              className="btn-arcade btn-arcade-green"
              style={{ fontSize: 11, padding: '12px 24px' }}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Unlock Admin Access</span>
            </button>
          </div>
        </div>
      </ArcadeLayout>
    );
  }

  return (
    <ArcadeLayout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px 20px 40px' }}>
        {/* Top Header Banner with Pennants */}
        <div className="rpg-header-banner">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
            <BannerFlag width={36} height={46} />
            <div>
              <h2 className="rpg-banner-title">ADMIN DASHBOARD</h2>
            </div>
            <BannerFlag width={36} height={46} />
          </div>
        </div>

        {/* Top Metric Cards (Row of 4) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
            marginBottom: 20,
          }}
        >
          {/* Total Students */}
          <div className="rpg-panel-stone" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #334155',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94a3b8',
              }}
            >
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Total Students</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                {summary.totalUsers.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Active Today */}
          <div className="rpg-panel-stone" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                background: '#090c10',
                border: '1px solid #22c55e',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#4ade80',
              }}
            >
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Active Today</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                {summary.activeToday.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Problems */}
          <div className="rpg-panel-stone" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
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
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Problems</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#fef08a' }}>
                {summary.totalProblems.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Submissions */}
          <div className="rpg-panel-stone" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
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
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: '#94a3b8' }}>Submissions</div>
              <div style={{ fontSize: 24, fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: '#93c5fd' }}>
                {summary.submissions.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Daily Submissions Chart (Left) + Recent Activity (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
            gap: 20,
            marginBottom: 20,
          }}
        >
          {/* Daily Submissions Chart */}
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
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Daily Submissions (Last 7 Days)</span>
            </div>

            {/* Glowing Green Line Graph */}
            <div style={{ position: 'relative', height: 160, width: '100%' }}>
              <svg width="100%" height="100%" viewBox="0 0 500 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="adminChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="40" y1="20" x2="490" y2="20" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="40" y1="60" x2="490" y2="60" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="40" y1="100" x2="490" y2="100" stroke="#1e293b" strokeDasharray="4 4" />
                <line x1="40" y1="140" x2="490" y2="140" stroke="#334155" />

                {/* Y-axis labels */}
                <text x="5" y="25" fill="#64748b" fontSize="10" fontFamily="monospace">1,000</text>
                <text x="15" y="65" fill="#64748b" fontSize="10" fontFamily="monospace">600</text>
                <text x="15" y="105" fill="#64748b" fontSize="10" fontFamily="monospace">200</text>
                <text x="25" y="145" fill="#64748b" fontSize="10" fontFamily="monospace">0</text>

                {/* Shaded Area */}
                <polygon
                  points="50,110 115,85 180,95 245,65 310,75 375,50 440,30 440,140 50,140"
                  fill="url(#adminChartGrad)"
                />

                {/* Green Line */}
                <polyline
                  points="50,110 115,85 180,95 245,65 310,75 375,50 440,30"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="3"
                />

                {/* Glowing Nodes */}
                <circle cx="50" cy="110" r="4" fill="#86efac" />
                <circle cx="115" cy="85" r="4" fill="#86efac" />
                <circle cx="180" cy="95" r="4" fill="#86efac" />
                <circle cx="245" cy="65" r="4" fill="#86efac" />
                <circle cx="310" cy="75" r="4" fill="#86efac" />
                <circle cx="375" cy="50" r="4" fill="#86efac" />
                <circle cx="440" cy="30" r="4" fill="#86efac" />
              </svg>
            </div>

            {/* X-axis days */}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 40, marginTop: 4, fontFamily: 'monospace', fontSize: 11, color: '#94a3b8' }}>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fbbf24',
                marginBottom: 16,
              }}
            >
              Recent Activity
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: '#090c10', border: '1px solid #1e293b', borderRadius: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                    New student registered: <strong>priya_sharma</strong> (SE, Computer)
                  </span>
                </div>
                <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>5 min ago</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: '#090c10', border: '1px solid #1e293b', borderRadius: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Code2 className="w-4 h-4 text-amber-400" />
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                    Problem submitted: <strong>rahul_07</strong> solved &quot;Two Sum&quot;
                  </span>
                </div>
                <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>12 min ago</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: '#090c10', border: '1px solid #1e293b', borderRadius: 5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Plus className="w-4 h-4 text-cyan-400" />
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#f8fafc' }}>
                    New problem added: &quot;Binary Search&quot; (Medium)
                  </span>
                </div>
                <span style={{ fontSize: 10, color: '#64748b', fontFamily: 'monospace' }}>1 hour ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Manage Problems (Left) + System Status (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))',
            gap: 20,
          }}
        >
          {/* Manage Problems Table */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 'bold', color: '#fbbf24' }}>
                Manage Problems
              </div>
              <button
                type="button"
                onClick={handleOpenAdd}
                className="btn-arcade btn-arcade-green"
                style={{ fontSize: 9, padding: '7px 12px' }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Problem</span>
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2d3748', color: '#94a3b8', fontSize: 11 }}>
                  <th style={{ padding: '8px 10px' }}>#</th>
                  <th style={{ padding: '8px 10px' }}>Problem Name</th>
                  <th style={{ padding: '8px 10px' }}>Difficulty</th>
                  <th style={{ padding: '8px 10px' }}>Status</th>
                  <th style={{ padding: '8px 10px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {problems.map((prob, idx) => (
                  <tr key={prob.id} style={{ borderBottom: '1px solid #1e293b' }}>
                    <td style={{ padding: '10px 10px', color: '#64748b' }}>{idx + 1}</td>
                    <td style={{ padding: '10px 10px', fontWeight: 'bold', color: '#f8fafc' }}>{prob.name}</td>
                    <td style={{ padding: '10px 10px' }}>
                      <span className={prob.difficulty === 'Easy' ? 'badge-diff-easy' : prob.difficulty === 'Medium' ? 'badge-diff-medium' : 'badge-diff-hard'}>
                        {prob.difficulty}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#4ade80', fontSize: 11 }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {prob.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 10px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6 }}>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(prob)}
                          className="btn-arcade btn-arcade-brown"
                          style={{ fontSize: 8, padding: '5px 8px' }}
                          title="Edit Problem"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(prob.id)}
                          className="btn-arcade btn-arcade-red"
                          style={{ fontSize: 8, padding: '5px 8px' }}
                          title="Delete Problem"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* System Status Panel */}
          <div className="rpg-panel-stone" style={{ padding: 20 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 'bold', color: '#fbbf24', marginBottom: 16 }}>
              System Status
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Judge0 Operational */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: '#090c10',
                  border: '1px solid #1e293b',
                  borderRadius: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Server className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#f8fafc' }}>
                      Judge0 (Code Execution)
                    </div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>
                      Execution Sandbox & Resource Limiter
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    background: '#064e3b',
                    border: '1px solid #22c55e',
                    color: '#86efac',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 'bold',
                    padding: '4px 10px',
                    borderRadius: 4,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Operational
                </span>
              </div>

              {/* Application API Operational */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: '#090c10',
                  border: '1px solid #1e293b',
                  borderRadius: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Activity className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 'bold', color: '#f8fafc' }}>
                      Application API
                    </div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>
                      Express REST Server & SQLite Database
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    background: '#064e3b',
                    border: '1px solid #22c55e',
                    color: '#86efac',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    fontWeight: 'bold',
                    padding: '4px 10px',
                    borderRadius: 4,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Operational
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {isModalOpen && (
          <div className="rpg-modal-overlay">
            <div className="rpg-modal-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: '#fbbf24', margin: 0 }}>
                  {editingProblem ? 'EDIT PROBLEM' : 'ADD NEW PROBLEM'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProblem} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                    Problem Title:
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="rpg-input"
                    style={{ width: '100%' }}
                    placeholder="e.g. Merge K Sorted Lists"
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                      Difficulty:
                    </label>
                    <select
                      value={formDifficulty}
                      onChange={(e) => setFormDifficulty(e.target.value)}
                      className="rpg-select"
                      style={{ width: '100%' }}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: '#cbd5e1', marginBottom: 4 }}>
                      Status:
                    </label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value)}
                      className="rpg-select"
                      style={{ width: '100%' }}
                    >
                      <option value="Published">Published</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 12 }}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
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
                    Save Problem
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
