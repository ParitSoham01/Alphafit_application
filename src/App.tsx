import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import BarbellRowScreen from './BarbellRow';
import RecoveryProtocol from './pages/24hRecoveryProtocol';
import WorkoutOverview from './pages/WorkoutSessionOverview';
import ThoracicAI from './pages/ThoracicRotationsAiFeedback';

function Home() {
  const navigate = useNavigate();
  return (
    <div className="flex-1 bg-background-dark text-slate-100 font-display min-h-screen">
      <nav className="sticky top-0 z-50 border-b border-border-dark bg-background-dark/80 backdrop-blur-md px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">analytics</span>
          <h1 className="text-sm font-bold tracking-widest uppercase text-slate-100">Alpha Fit | Laboratory</h1>
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center pt-16 gap-4 px-6">
        <h2 className="text-3xl font-bold">Stitch API V2</h2>
        <p className="text-slate-400 text-center mb-4">Select a module to view Web Layout</p>

        <button
          onClick={() => navigate('/barbell-row')}
          className="w-full max-w-sm px-6 py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest hover:bg-primary/80 transition-opacity"
        >
          Load Barbell AI
        </button>

        <button
          onClick={() => navigate('/thoracic')}
          className="w-full max-w-sm px-6 py-4 bg-accent-blue text-white rounded-xl font-bold uppercase tracking-widest hover:bg-accent-blue/80 transition-opacity"
        >
          Thoracic Rotations AI
        </button>

        <button
          onClick={() => navigate('/recovery')}
          className="w-full max-w-sm px-6 py-4 bg-card-dark border border-white/5 text-slate-200 rounded-xl font-bold uppercase tracking-widest hover:bg-white/5 transition-opacity"
        >
          24h Recovery Protocol
        </button>

        <button
          onClick={() => navigate('/workout-overview')}
          className="w-full max-w-sm px-6 py-4 bg-card-dark border border-white/5 text-slate-200 rounded-xl font-bold uppercase tracking-widest hover:bg-white/5 transition-opacity"
        >
          Session Overview
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/barbell-row" element={<BarbellRowScreen />} />
        <Route path="/thoracic" element={<ThoracicAI />} />
        <Route path="/recovery" element={<RecoveryProtocol />} />
        <Route path="/workout-overview" element={<WorkoutOverview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
