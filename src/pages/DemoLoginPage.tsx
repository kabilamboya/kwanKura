import { useState, type FormEvent } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './DemoLoginPage.css';

type DemoLoginPageProps = { onLogin: (displayName: string) => void };

export function DemoLoginPage({ onLogin }: DemoLoginPageProps) {
  const [displayName, setDisplayName] = useState('Demo User');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  function startSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = searchParams.get('next');
    const safeNext = next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
    onLogin(displayName.trim() || 'Demo User');
    navigate(safeNext, { replace: true });
  }

  return (
    <section className="demo-login-page">
      <div className="demo-login-card">
        <span className="eyebrow">KWANKURA / DEMO ACCOUNT</span>
        <h1>Welcome back.</h1>
        <p className="demo-login-intro">Start a local demo session to view your saved tickets and virtual account.</p>
        <div className="demo-auth-warning" role="note"><ShieldAlert size={18} /><span><strong>Demo session only</strong>This is not secure user authentication. No password, account, or identity is verified or sent to a server. Don’t enter sensitive information.</span></div>
        <form onSubmit={startSession}>
          <label htmlFor="demo-display-name">Display name</label>
          <input id="demo-display-name" autoComplete="nickname" maxLength={40} value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
          <button type="submit">Continue as demo user <ArrowRight size={16} /></button>
        </form>
        <Link to="/dashboard" className="demo-login-skip">Continue to public election overview</Link>
      </div>
    </section>
  );
}
