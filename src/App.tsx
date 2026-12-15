import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { MarketDashboard, type MarketSelection } from './components/markets/MarketDashboard';
import { Coverage, Elections, History, Page, Profile, Results } from './pages/Pages';
import { Home } from './pages/Home';
import { potentialReturn, validateStake } from './utils/betting';
import { loadPrototypeState, savePrototypeState } from './utils/prototypeStorage';

function App() {
  const [prototype, setPrototype] = useState(loadPrototypeState);
  const [selection, setSelection] = useState<MarketSelection>(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    savePrototypeState(prototype);
  }, [prototype]);

  function placePrediction(stake: number) {
    if (!selection) return;

    const error = validateStake(stake, prototype.balance);
    if (error || selection.market.status !== 'Open') {
      setNotice(error ?? 'This demo market is not open for virtual predictions.');
      return;
    }

    const prediction = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      market: selection.market.title,
      outcome: selection.outcome.label,
      stake,
      odds: selection.outcome.odds,
      potentialReturn: potentialReturn(stake, selection.outcome.odds),
      createdAt: new Date().toISOString(),
    };

    setPrototype((current) => ({
      balance: Math.round((current.balance - stake) * 100) / 100,
      predictions: [prediction, ...current.predictions],
    }));
    setNotice(`Virtual prediction placed: ${selection.outcome.label}, KES ${stake.toFixed(2)}.`);
    setSelection(null);
  }

  const dashboard = (
    <MarketDashboard
      balance={prototype.balance}
      selection={selection}
      onSelect={(market, outcome) => {
        setSelection({ market, outcome });
        setNotice('');
      }}
      onPlace={placePrediction}
    />
  );

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="main">
          <header className="topbar">
            <span><span className="online-dot" /> PROTOTYPE ENVIRONMENT</span>
            <span>🇰🇪 Kenya · 2027</span>
          </header>
          <div className="main-content">
            <div className="notice-banner">DEMO ONLY · Fictional candidates and simulated odds · No real-money betting · Not affiliated with IEBC</div>
            {notice && <p className="success-message" role="status">{notice}</p>}
            <Routes>
              <Route path="/" element={dashboard} />
              <Route path="/overview" element={<Home />} />
              <Route path="/elections" element={<Elections />} />
              <Route path="/coverage" element={<Coverage />} />
              <Route path="/results" element={<Results />} />
              <Route path="/predictions" element={dashboard} />
              <Route path="/history" element={<History predictions={prototype.predictions} />} />
              <Route path="/profile" element={<Profile balance={prototype.balance} />} />
              <Route path="*" element={<Page title="Page not found" description="The requested page does not exist."><Link to="/">Return to dashboard</Link></Page>} />
            </Routes>
            <footer className="app-footer">KwanKura is an independent prototype. Virtual balances have no cash value.</footer>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
