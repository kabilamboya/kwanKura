import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BarChart3, ChevronLeft, ChevronRight, House, Map, Newspaper } from 'lucide-react';

const primaryLinks = [
	{ to: '/overview', label: 'Overview', icon: House },
	{ to: '/elections', label: 'Election explorer', icon: Map },
];

const informationLinks = [
	{ to: '/coverage', label: 'Coverage', icon: Newspaper },
	{ to: '/results', label: 'Results', icon: BarChart3 },
];

function NavigationLinks({ links }: { links: Array<{ to: string; label: string; icon: typeof House }> }) {
	return links.map(({ to, label, icon: Icon }) => (
		<NavLink
			key={to}
			to={to}
			className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
			title={label}
			aria-label={label}
			data-label={label}
		>
			<Icon size={18} aria-hidden="true" /><span className="nav-label">{label}</span>
		</NavLink>
	));
}

export function Sidebar() {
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
			<Link to="/overview" className="brand" aria-label="KwanKura election information home">
				<span className="brand-icon">◆</span>
				<div className="brand-copy"><strong>KwanKura</strong><small>KENYA 2027</small></div>
			</Link>
			<nav aria-label="Primary navigation"><NavigationLinks links={primaryLinks} /></nav>
			<div className="sidebar-secondary">
				<span className="sidebar-group-label">ELECTION INFO</span>
				<nav aria-label="Election information"><NavigationLinks links={informationLinks} /></nav>
			</div>
			<div className="sidebar-footer"><span className="online-dot" /><span className="footer-copy">Independent information</span></div>
		</aside>
	);
}
