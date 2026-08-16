import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CodingArena from './pages/CodingArena/CodingArena';

function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          CodeArena
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          Learn. Code. Compete.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
          System Online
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
      </Routes>
    </BrowserRouter>
  );
}

export default App;