import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BarChart3, ChevronLeft, ChevronRight, History, House, LayoutDashboard, Newspaper, UserPlus, UserRound, Wallet } from 'lucide-react';

const bettingLinks = [
	{ to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
	{ to: '/', label: 'Betting dashboard', icon: House, end: true },
];

const informationLinks = [
	{ to: '/coverage', label: 'Coverage', icon: Newspaper },
	{ to: '/results', label: 'Results', icon: BarChart3 },
];

const profileLinks = [
	{ to: '/candidate-submission', label: 'Add candidate', icon: UserPlus },
	{ to: '/profile', label: 'My bets', icon: History },
	{ to: '/wallet', label: 'Wallet', icon: Wallet },
	{ to: '/history', label: 'History', icon: History },
];

function NavigationLinks({ links }: { links: typeof bettingLinks | typeof informationLinks | typeof profileLinks }) {
	return links.map(({ to, label, icon: Icon, ...options }) => (
		<NavLink
			key={to}
			to={to}
			end={'end' in options ? options.end : false}
			className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
			title={label}
			aria-label={label}
			data-label={label}
		>
			<Icon size={18} aria-hidden="true" /><span className="nav-label">{label}</span>
		</NavLink>
	));
}

export function Sidebar({ demoUser }: { demoUser: string | null }) {
	const [isCollapsed, setIsCollapsed] = useState(() => {
		try { return window.localStorage.getItem('kwankura-sidebar-collapsed') === 'true'; } catch { return false; }
	});

	useEffect(() => {
		try { window.localStorage.setItem('kwankura-sidebar-collapsed', String(isCollapsed)); } catch { /* Sidebar state remains active for this page view. */ }
	}, [isCollapsed]);

	return (
		<aside className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
			<button
				type="button"
				className="sidebar-toggle"
				aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
				aria-expanded={!isCollapsed}
				onClick={() => setIsCollapsed((current) => !current)}
			>
				{isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
			</button>
			<Link to="/" className="brand" aria-label="KwanKura betting dashboard home">
				<span className="brand-icon">◆</span>
				<div className="brand-copy"><strong>KwanKura</strong><small>KENYA 2027 · DEMO</small></div>
			</Link>
			<nav aria-label="Betting navigation"><NavigationLinks links={bettingLinks} /></nav>
			<nav aria-label="Account navigation">
				{demoUser ? (
					<div className="profile-navigation">
						<div className="profile-heading" role="heading" aria-level={2}>
							<UserRound size={18} aria-hidden="true" /><span className="nav-label">Demo profile</span>
						</div>
						<div className="profile-submenu" aria-label="Demo profile subcategories">
							<NavigationLinks links={profileLinks} />
						</div>
					</div>
				) : (
					<NavLink
						to="/login"
						className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
						title="Sign in"
						aria-label="Sign in"
						data-label="Sign in"
					>
						<UserRound size={18} aria-hidden="true" /><span className="nav-label">Sign in</span>
					</NavLink>
				)}
			</nav>
			<div className="sidebar-secondary">
				<span className="sidebar-group-label">ELECTION INFO</span>
				<nav aria-label="Election information"><NavigationLinks links={informationLinks} /></nav>
			</div>
			<div className="sidebar-footer"><span className="online-dot" /><span className="footer-copy">Virtual simulation only</span></div>
		</aside>
	);
}
