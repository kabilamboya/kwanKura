import type { Market, Outcome } from '../../types/election';

export function MarketCard({ market, onSelect, selected }: { market: Market; onSelect: (market: Market, outcome: Outcome) => void; selected: string[] }) {
	return (
		<article className="panel market-card">
			<div className="market-top"><span className="pill">{market.category}</span><span className={`status ${market.status === 'Open' ? 'open' : ''}`}>{market.status}</span></div>
			<h3>{market.title}</h3>
			<p className="muted">{market.location} · Illustrative outcomes · One pick per {market.betCategory ?? market.category} category</p>
			<div className="odds-grid">
				{market.outcomes.map((outcome) => {
					  const isSelected = selected.includes(`${market.id}:${outcome.id}`);
					return (
						<button type="button" key={outcome.id} disabled={market.status !== 'Open'} aria-pressed={isSelected} aria-label={`${outcome.label}, simulated odds ${outcome.odds.toFixed(2)}`} onClick={() => onSelect(market, outcome)} className={`odd ${isSelected ? 'chosen' : ''}`}>
							<span>{outcome.label}</span><strong>{outcome.odds.toFixed(2)}</strong>
						</button>
					);
				})}
			</div>
			<small className="market-odds-note">Simulated odds for prototype demonstration only · Not polling</small>
		</article>
	);
}
