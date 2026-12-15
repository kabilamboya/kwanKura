import { NavLink, Link } from 'react-router-dom';
import { BarChart3, History, House, Landmark, LayoutDashboard, Newspaper, UserRound, Wallet } from 'lucide-react';

const bettingLinks = [
	{ to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
	{ to: '/', label: 'Betting dashboard', icon: House, end: true },
	{ to: '/history', label: 'My bets', icon: History },
	{ to: '/profile', label: 'Virtual wallet', icon: Wallet },
];

const informationLinks = [
	{ to: '/coverage', label: 'Coverage', icon: Newspaper },
	{ to: '/results', label: 'Results', icon: BarChart3 },
];

function NavigationLinks({ links }: { links: typeof bettingLinks | typeof informationLinks }) {
	return links.map(({ to, label, icon: Icon, ...options }) => (
		<NavLink key={to} to={to} end={'end' in options ? options.end : false} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
			<Icon size={18} />{label}
		</NavLink>
	));
}

export function Sidebar({ demoUser }: { demoUser: string | null }) {
	return (
		<aside className="sidebar">
			<Link to="/" className="brand" aria-label="KwanKura betting dashboard home">
				<span className="brand-icon">◆</span>
				<div><strong>KwanKura</strong><small>KENYA 2027 · DEMO</small></div>
			</Link>
			<nav aria-label="Betting navigation"><NavigationLinks links={bettingLinks} /></nav>
			<nav aria-label="Account navigation">
				<NavLink to={demoUser ? '/profile' : '/login'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
					<UserRound size={18} />{demoUser ? 'Demo profile' : 'Sign in'}
				</NavLink>
			</nav>
			<div className="sidebar-secondary">
				<span className="sidebar-group-label">ELECTION INFO</span>
				<nav aria-label="Election information"><NavigationLinks links={informationLinks} /></nav>
			</div>
			<div className="sidebar-footer"><span className="online-dot" /> Virtual simulation only</div>
		</aside>
	);
}
