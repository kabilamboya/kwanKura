import { useState, type FormEvent } from 'react';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './SignInPage.css';

type SignInPageProps = { onLogin: (displayName: string) => void };

export function SignInPage({ onLogin }: SignInPageProps) {
  const [displayName, setDisplayName] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  function startSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = searchParams.get('next');
    const safeNext = next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
    onLogin(displayName.trim() || 'Account holder');
    navigate(safeNext, { replace: true });
  }

  return (
    <section className="account-login-page">
      <div className="account-login-card">
        <span className="eyebrow">KWANKURA / ACCOUNT</span>
        <h1>Welcome.</h1>
        <p className="account-login-intro">Enter a display name to view tickets and your virtual account on this device.</p>
        <div className="account-auth-warning" role="note"><ShieldAlert size={18} /><span><strong>Browser-only profile</strong>This profile is stored only in this browser. It is not password-protected and does not verify identity. Do not enter sensitive information.</span></div>
        <form onSubmit={startSession}>
          <label htmlFor="account-display-name">Display name</label>
          <input id="account-display-name" autoComplete="nickname" maxLength={40} value={displayName} onChange={(event) => setDisplayName(event.target.value)} />
          <button type="submit">Continue <ArrowRight size={16} /></button>
        </form>
        <Link to="/dashboard" className="account-login-skip">Continue to election overview</Link>
      </div>
    </section>
  );
}