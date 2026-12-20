import { lazy, Suspense, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Prediction, SavedTicket } from '../types/election';
import { markets } from '../data/mockElections';
const GeographyExplorer = lazy(() => import('../components/elections/GeographyExplorer').then((module) => ({ default: module.GeographyExplorer })));
export function Page({title,description,children}:{title:string;description:string;children?:ReactNode}){return <section><div className="page-heading"><span className="eyebrow">KWANKURA / KENYA 2027</span><h1>{title}</h1><p>{description}</p></div>{children}</section>}
export function Elections(){return <Page title="Election explorer" description="Explore Kenya’s electoral hierarchy alongside illustrative market examples. Candidate examples are not confirmed nominations."><Suspense fallback={<div className="panel padded muted">Loading historical geography…</div>}><GeographyExplorer/></Suspense><div className="panel padded election-market-list"><div className="section-heading"><h2>Illustrative demo markets</h2><span className="pill green">SIMULATED ODDS</span></div>{markets.map(m=><div className="list-row" key={m.id}><strong>{m.title}</strong><span className="muted">{m.category} · {m.location} · {m.status}</span></div>)}
<Link className="secondary-btn" to="/predictions">Open prediction dashboard →</Link>
</div></Page>}
export function Coverage(){return <Page title="Election coverage" description="A dedicated place for source-linked reporting. No live feed or reporting source is connected in this prototype."><div className="panel padded"><span className="pill">NO LIVE FEED</span><h2>Coverage desk</h2><p className="muted">This section is intentionally empty rather than presenting invented election news as fact. Future items should include a publisher, source link, publication time and clear editorial status.</p>
<div className="list-row"><strong>Reporting and analysis</strong><span className="muted">Awaiting verified sources</span></div>
<div className="list-row"><strong>Official announcements</strong><span className="muted">No feed connected</span></div>
<div className="list-row"><strong>Live broadcasts</strong><span className="muted">Only added where provider terms permit</span></div>
</div></Page>}
export function Results(){return <Page title="Election results" description="Official and provisional results will be distinguished and attributed to their sources."><div className="panel padded"><span className="pill">NOT REPORTED</span><h2>Results not available</h2><p className="muted">No official 2027 results are shown. This prototype does not infer winners, invent vote totals or present simulated market odds as election results.</p></div></Page>}
export function History({ predictions, savedTickets = [], title = 'My bets', description = 'Your virtual tickets saved in this browser. No real money is wagered.' }: { predictions: Prediction[]; savedTickets?: SavedTicket[]; title?: string; description?: string }) {
	return (
		<Page title={title} description={description}>
			<div className="panel padded">
				{savedTickets.length > 0 && <section className="saved-tickets-section" aria-labelledby="saved-tickets-heading">
					<div className="section-heading"><h2 id="saved-tickets-heading">Saved tickets</h2><span className="pill">{savedTickets.length} DRAFT{savedTickets.length === 1 ? '' : 'S'}</span></div>
					<p className="muted">Drafts are stored in this browser and do not deduct virtual balance.</p>
					{savedTickets.map((ticket) => <article className="saved-ticket" key={ticket.id}>
						<div className="history-ticket-header"><strong>{ticket.legs.length} {ticket.legs.length === 1 ? 'pick' : 'picks'}</strong><time className="muted" dateTime={ticket.createdAt}>{new Date(ticket.createdAt).toLocaleString()}</time></div>
						<ul className="history-legs">{ticket.legs.map((leg, index) => <li key={`${ticket.id}-${index}`}><span>{leg.category} · {leg.market}</span><strong>{leg.outcome} <small>@ {leg.odds.toFixed(2)}</small></strong></li>)}</ul>
						<div className="history-ticket-footer"><span>Planned stake KES {ticket.stake.toFixed(2)}</span><strong>Saved draft</strong></div>
					</article>)}
				</section>}
				{predictions.length > 0 && <div className="section-heading"><h2>Placed virtual bets</h2></div>}
				{predictions.length ? predictions.map((prediction) => {
					const legs = prediction.legs?.length
						? prediction.legs
						: [{ market: prediction.market, category: 'Legacy ticket', outcome: prediction.outcome, odds: prediction.odds }];
					return (
						<article className="history-ticket" key={prediction.id}>
							<div className="history-ticket-header">
								<strong>{legs.length} {legs.length === 1 ? 'pick' : 'picks'}</strong>
								<time className="muted" dateTime={prediction.createdAt}>{new Date(prediction.createdAt).toLocaleString()}</time>
							</div>
							<ul className="history-legs">
								{legs.map((leg, index) => <li key={`${prediction.id}-${index}`}><span>{leg.category} · {leg.market}</span><strong>{leg.outcome} <small>@ {leg.odds.toFixed(2)}</small></strong></li>)}
							</ul>
							<div className="history-ticket-footer"><span>Stake KES {prediction.stake.toFixed(2)} · Odds {prediction.odds.toFixed(2)}</span><strong>Potential return KES {prediction.potentialReturn.toFixed(2)}</strong></div>
						</article>
					);
				}) : savedTickets.length === 0 && <p className="muted">No virtual bets or saved tickets yet. Choose an outcome on the <Link to="/predictions">betting dashboard</Link> to start a ticket.</p>}
			</div>
		</Page>
	);
}
export function Wallet({ balance }: { balance: number }) {
	return (
		<Page title="Wallet" description="A browser-only virtual balance. No real money or payments are involved.">
			<div className="panel padded wallet-card">
				<span className="eyebrow">SIMULATED WALLET</span>
				<h2>Virtual balance</h2>
				<div className="balance">KES {balance.toFixed(2)}</div>
				<p className="muted">This Kenyan-shilling balance has no cash value and is stored locally in this browser. It is not connected to deposits, withdrawals, payments or prizes.</p>
			</div>
		</Page>
	);
}

export function Profile({ predictions, savedTickets = [] }: { predictions: Prediction[]; savedTickets?: SavedTicket[] }) {
	return <History predictions={predictions} savedTickets={savedTickets} />;
}
