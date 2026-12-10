import { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext';
import { DemoProvider } from './context/DemoContext';
import LearningMap from './pages/Home/LearningMap';
import ProblemCatalogue from './pages/Arena/ProblemCatalogue';
import CodingArena from './pages/CodingArena/CodingArena';
import Leaderboard from './pages/Leaderboard/Leaderboard';
import StudentProfile from './pages/Profile/StudentProfile';
import Rewards from './pages/Rewards/Rewards';
import AdminDashboard from './pages/Admin/AdminDashboard';
import DemoHub from './pages/Demo/DemoHub';
import DemoCodingArena from './pages/Demo/DemoCodingArena';
import DemoLeaderboard from './pages/Demo/DemoLeaderboard';
import DemoProfile from './pages/Demo/DemoProfile';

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
        <div style={{ minHeight: '100vh', background: '#0a0d12', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 500, padding: 24, borderRadius: 8, background: '#141820', border: '2px solid #ef4444', textAlign: 'center' }}>
            <h2 style={{ fontSize: 18, color: '#f87171', marginBottom: 12 }}>Application Error</h2>
            <p style={{ fontSize: 12, fontFamily: 'monospace', color: '#cbd5e1', background: '#090c10', padding: 12, borderRadius: 4, textAlign: 'left', overflow: 'auto', maxHeight: 160 }}>
              {this.state.error?.message || String(this.state.error)}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.href = '/';
              }}
              style={{ marginTop: 16, padding: '8px 16px', background: '#22c55e', color: '#090c10', fontWeight: 'bold', border: 'none', borderRadius: 4, cursor: 'pointer' }}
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

function IsolatedDemoShell() {
  return (
    <DemoProvider>
      <Outlet />
    </DemoProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <StudentProvider>
        <BrowserRouter>
          <Routes>
            {/* 1. Home / Learning Map (Screen A) */}
            <Route path="/" element={<LearningMap />} />

            {/* 2. Arena / Problem Catalogue (Screen B) */}
            <Route path="/arena" element={<ProblemCatalogue />} />

            {/* 3. Coding Environment (Screen C) */}
            <Route path="/coding" element={<CodingArena />} />
            <Route path="/coding/:questionId" element={<CodingArena />} />

            {/* 4. Leaderboard (Screen D) */}
            <Route path="/leaderboard" element={<Leaderboard />} />

            {/* 5. Student Profile (Screen E) */}
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/dashboard" element={<Navigate to="/profile" replace />} />

            {/* 6. Admin Dashboard (Screen F) */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* 7. Rewards Page (Screen G) */}
            <Route path="/rewards" element={<Rewards />} />

            {/* 8. Isolated Interactive Demo Mode (Frontend-Only Sandbox) */}
            <Route path="/demo" element={<IsolatedDemoShell />}>
              <Route index element={<DemoHub />} />
              <Route path="arena" element={<Navigate to="/demo" replace />} />
              <Route path="coding" element={<DemoCodingArena />} />
              <Route path="coding/:questionId" element={<DemoCodingArena />} />
              <Route path="leaderboard" element={<DemoLeaderboard />} />
              <Route path="profile" element={<DemoProfile />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </StudentProvider>
    </ErrorBoundary>
  );
}

export default App;
