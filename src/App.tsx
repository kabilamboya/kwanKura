import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Coverage, Elections, Page, Results } from './pages/Pages';
import { Home } from './pages/Home';
import { CandidateSubmissionPage } from './pages/CandidateSubmissionPage';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <main className="main">
          <header className="topbar">
            <span><span className="online-dot" /> KENYA ELECTION INFORMATION</span>
            <div className="topbar-account"><span>🇰🇪 Kenya · 2027</span></div>
          </header>
          <div className="main-content">
            <div className="notice-banner">Historical electoral geography uses a 2022 baseline · Official 2027 results are not available · Not affiliated with IEBC</div>
            <Routes>
              <Route path="/" element={<Navigate to="/overview" replace />} />
              <Route path="/overview" element={<Home />} />
              <Route path="/dashboard" element={<Navigate to="/overview" replace />} />
              <Route path="/elections" element={<Elections />} />
              <Route path="/coverage" element={<Coverage />} />
              <Route path="/results" element={<Results />} />
              <Route path="/candidate-submission" element={<CandidateSubmissionPage />} />
              <Route path="/predictions" element={<Page title="Predictions unavailable" description="No candidate markets, odds, tickets, or wallet balances are currently offered." />} />
              <Route path="/login" element={<Page title="Accounts unavailable" description="Account access is currently unavailable. No personal account data is collected or stored by this page." />} />
              <Route path="/profile" element={<Navigate to="/login" replace />} />
              <Route path="/wallet" element={<Navigate to="/predictions" replace />} />
              <Route path="/history" element={<Navigate to="/predictions" replace />} />
              <Route path="*" element={<Page title="Page not found" description="The requested page does not exist."><Link to="/">Return to dashboard</Link></Page>} />
            </Routes>
            <footer className="app-footer">Independent election information. Official results are published only when verified sources are available.</footer>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
