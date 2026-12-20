import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { MarketDashboard, type MarketSelection } from './components/markets/MarketDashboard';
import { Coverage, Elections, History, Page, Profile, Results, Wallet } from './pages/Pages';
import { Home } from './pages/Home';
import { OverviewDashboard } from './pages/OverviewDashboard';
import { DemoLoginPage } from './pages/DemoLoginPage';
import { CandidateSubmissionPage } from './pages/CandidateSubmissionPage';
import type { Prediction, SavedTicket } from './types/election';
import { combinedOdds, potentialReturn, validateStake } from './utils/betting';
import { loadPrototypeState, savePrototypeState } from './utils/prototypeStorage';

function App() {
  const [prototype, setPrototype] = useState(loadPrototypeState);
  const [selections, setSelections] = useState<MarketSelection[]>([]);
  const [notice, setNotice] = useState('');
  const [demoUser, setDemoUser] = useState<string | null>(() => {
    try { return window.sessionStorage.getItem('kwankura-demo-session'); } catch { return null; }
  });

  function startDemoSession(displayName: string) {
    setDemoUser(displayName);
    try { window.sessionStorage.setItem('kwankura-demo-session', displayName); } catch { /* Session remains active for this page view. */ }
  }

  function endDemoSession() {
    setDemoUser(null);
    try { window.sessionStorage.removeItem('kwankura-demo-session'); } catch { /* The page can continue without session storage. */ }
    setNotice('Demo session ended.');
  }

  useEffect(() => {
    savePrototypeState(prototype);
  }, [prototype]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  function saveTicket(stake: number, ticketType: 'Single' | 'Multi') {
    if (!selections.length) return;
    const error = validateStake(stake, prototype.balance);
    if (error || selections.some(({ market }) => market.status !== 'Open')) {
      setNotice(error ?? 'Only open demo markets can be saved to a ticket.');
      return;
    }

    const ticket: SavedTicket = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      createdAt: new Date().toISOString(),
      stake,
      ticketType,
      legs: selections.map(({ market, outcome }) => ({
        market: market.title,
        category: market.betCategory ?? market.category,
        outcome: outcome.label,
        odds: outcome.odds,
      })),
    };

    setPrototype((current) => ({ ...current, savedTickets: [ticket, ...current.savedTickets] }));
    setNotice('Ticket saved. You can find it in My bets.');
  }

  function placePrediction(stake: number, ticketType: 'Single' | 'Multi') {
    if (!selections.length) return;

    const totalStake = stake;
    const error = validateStake(stake, prototype.balance);
    const balanceError = totalStake > prototype.balance ? 'Insufficient virtual balance.' : null;
    if (error || balanceError || selections.some(({ market }) => market.status !== 'Open')) {
      setNotice(error ?? balanceError ?? 'Every selection on a ticket must be an open demo market.');
      return;
    }

    const odds = combinedOdds(selections.map(({ outcome }) => outcome.odds));
    const legs = selections.map(({ market, outcome }) => ({
      market: market.title,
      category: market.betCategory ?? market.category,
      outcome: outcome.label,
      odds: outcome.odds,
    }));
    const createdAt = new Date().toISOString();
    const id = () => typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const predictions: Prediction[] = ticketType === 'Single'
      ? selections.map(({ market, outcome }, index) => ({
        id: id(),
        market: market.title,
        outcome: outcome.label,
        stake,
        odds: outcome.odds,
        potentialReturn: potentialReturn(stake, outcome.odds),
        createdAt,
        ticketType: 'Single',
        legs: [legs[index]],
      }))
      : [{
        id: id(),
        market: legs.map((leg) => leg.market).join(' + '),
        outcome: legs.map((leg) => leg.outcome).join(' + '),
        stake,
        odds,
        potentialReturn: potentialReturn(stake, odds),
        createdAt,
        ticketType: 'Multi',
        legs,
      }];

    setPrototype((current) => ({
      ...current,
      balance: Math.round((current.balance - totalStake) * 100) / 100,
      predictions: [...predictions.reverse(), ...current.predictions],
    }));
    setNotice(`Virtual ticket placed with ${selections.length} pick${selections.length === 1 ? '' : 's'} for KES ${totalStake.toFixed(2)}.`);
    setSelections([]);
  }

  const dashboard = (
    <MarketDashboard
      balance={prototype.balance}
      selections={selections}
      onSelect={(market, outcome) => {
        const category = market.betCategory ?? market.category;
        const currentCategory = selections.find((item) => (item.market.betCategory ?? item.market.category) === category);
        const isSamePick = currentCategory?.market.id === market.id && currentCategory.outcome.id === outcome.id;

        setSelections((current) => {
          const existingIndex = current.findIndex((item) => (item.market.betCategory ?? item.market.category) === category);
          if (existingIndex < 0) return [...current, { market, outcome }];
          if (current[existingIndex].market.id === market.id && current[existingIndex].outcome.id === outcome.id) {
            return current.filter((_, index) => index !== existingIndex);
          }
          return current.map((item, index) => index === existingIndex ? { market, outcome } : item);
        });

        setNotice(isSamePick
          ? `Removed ${outcome.label} from the ${category} category.`
          : currentCategory
            ? `Replaced the ${category} pick with ${outcome.label}. One pick per category.`
            : `Added ${outcome.label} to the ticket.`);
      }}
      onRemove={(marketId) => setSelections((current) => current.filter((item) => item.market.id !== marketId))}
      onPlace={placePrediction}
      onSave={saveTicket}
    />
  );

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar demoUser={demoUser} />
        <main className="main">
          <header className="topbar">
            <span><span className="online-dot" /> PROTOTYPE ENVIRONMENT</span>
            <div className="topbar-account"><span>🇰🇪 Kenya · 2027</span>{demoUser ? <><span className="demo-user-label">· Demo session: {demoUser}</span><button type="button" onClick={endDemoSession}>Sign out</button></> : <Link to="/login">Sign in</Link>}</div>
          </header>
          <div className="main-content">
            <div className="notice-banner">DEMO ONLY · Illustrative candidate examples and simulated odds · Names are not confirmed nominees · No real-money betting · Not affiliated with IEBC</div>
            {notice && <div className="app-toast" role="status" aria-live="polite">{notice}</div>}
            <Routes>
              <Route path="/" element={dashboard} />
              <Route path="/overview" element={<Home />} />
              <Route path="/dashboard" element={<OverviewDashboard />} />
              <Route path="/login" element={demoUser ? <Navigate to="/dashboard" replace /> : <DemoLoginPage onLogin={startDemoSession} />} />
              <Route path="/elections" element={<Elections />} />
              <Route path="/coverage" element={<Coverage />} />
              <Route path="/results" element={<Results />} />
              <Route path="/candidate-submission" element={<CandidateSubmissionPage />} />
              <Route path="/predictions" element={<Navigate to="/" replace />} />
              <Route path="/profile" element={demoUser ? <Profile predictions={prototype.predictions} savedTickets={prototype.savedTickets} /> : <Navigate to="/login?next=%2Fprofile" replace />} />
              <Route path="/wallet" element={demoUser ? <Wallet balance={prototype.balance} /> : <Navigate to="/login?next=%2Fwallet" replace />} />
              <Route path="/history" element={demoUser ? <History predictions={prototype.predictions} savedTickets={prototype.savedTickets} title="History" description="A chronological view of virtual bets and saved tickets." /> : <Navigate to="/login?next=%2Fhistory" replace />} />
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
