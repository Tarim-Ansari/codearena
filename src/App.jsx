import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CodingArena from './pages/CodingArena/CodingArena';

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
          CodeArena
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          Learn. Code. Compete.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            to="/coding"
            className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-lg shadow-cyan-500/20"
          >
            Enter Coding Arena
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-4 py-1.5 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Coding Engine Online • M2 Ready
          </div>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coding" element={<CodingArena />} />
        <Route path="/coding/:questionId" element={<CodingArena />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;