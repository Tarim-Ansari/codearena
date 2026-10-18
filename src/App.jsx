import { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import KioskHome from './pages/KioskHome/KioskHome';
import StudentDashboard from './pages/Dashboard/StudentDashboard';
import CodingArena from './pages/CodingArena/CodingArena';
import Leaderboard from './pages/Leaderboard/Leaderboard';
import AdminDashboard from './pages/Admin/AdminDashboard';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('CodeArena UI Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
          <div className="max-w-lg p-6 rounded-xl bg-slate-900 border border-rose-500/40 text-center space-y-4">
            <h2 className="text-xl font-bold text-rose-400">Application Error</h2>
            <p className="text-xs font-mono text-slate-300 bg-slate-950 p-3 rounded text-left overflow-auto max-h-40">
              {this.state.error?.message || String(this.state.error)}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.href = '/';
              }}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg text-xs"
            >
              Reload CodeArena
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* 1. Kiosk / Home */}
          <Route path="/" element={<KioskHome />} />

          {/* 2. Student Dashboard */}
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/profile" element={<Navigate to="/dashboard" replace />} />

          {/* 3. Coding Arena */}
          <Route path="/coding" element={<CodingArena />} />
          <Route path="/coding/:questionId" element={<CodingArena />} />

          {/* 4. Leaderboard */}
          <Route path="/leaderboard" element={<Leaderboard />} />

          {/* 5. Admin Dashboard */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;