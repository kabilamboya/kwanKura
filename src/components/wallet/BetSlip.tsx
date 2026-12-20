import { useState } from 'react';
import type { Market, Outcome } from '../../types/election';
import { combinedOdds, MAX_STAKE, MIN_STAKE, potentialReturn, validateStake } from '../../utils/betting';

type TicketPick = { market: Market; outcome: Outcome };
type TicketType = 'Single' | 'Multi';

export function BetSlip({ selections, balance, onRemove, onPlace, onSave }: { selections: TicketPick[]; balance: number; onRemove: (marketId: string) => void; onPlace: (stake: number, ticketType: TicketType) => void; onSave: (stake: number, ticketType: TicketType) => void }) {
	const [raw, setRaw] = useState('50');
	const ticketType: TicketType = selections.length > 1 ? 'Multi' : 'Single';
	const stake = raw.trim() === '' ? NaN : Number(raw);
	const totalStake = stake;
	const error = validateStake(stake, balance);
	const balanceError = selections.length && totalStake > balance ? 'Insufficient virtual balance.' : null;
	const odds = combinedOdds(selections.map(({ outcome }) => outcome.odds));
	const isCombined = selections.length > 1;
	const potentialPayout = potentialReturn(stake, odds);

	return (
		<section className="panel betslip" aria-label="Virtual prediction slip">
			<div className="section-heading"><h2>Bet slip</h2><span className="pill green">VIRTUAL</span></div>
			<p className="muted">Available virtual balance</p>
			<div className="balance">KES {balance.toFixed(2)}</div>
			<div className="ticket-type" aria-live="polite">{selections.length ? `${selections.length} pick${selections.length === 1 ? '' : 's'} on this ticket` : 'No picks yet'}</div>
			{selections.length ? (
				<ol className="ticket-picks">
					{selections.map(({ market, outcome }) => (
						<li className="ticket-pick" key={market.id}>
							<div><span className="ticket-category">{market.betCategory ?? market.category}</span><strong>{outcome.label}</strong><small>{market.location} · Simulated odds {outcome.odds.toFixed(2)}</small></div>
							<button type="button" className="remove-pick" aria-label={`Remove ${outcome.label} from ticket`} onClick={() => onRemove(market.id)}>×</button>
						</li>
					))}
				</ol>
			) : <p className="empty">Select an outcome to start a ticket. Add picks from other categories to include more than one outcome.</p>}
			<label className="field-label" htmlFor="stake">Virtual stake for this ticket (KES)</label>
			<input id="stake" type="number" min={MIN_STAKE} max={MAX_STAKE} step="0.01" value={raw} aria-describedby={error ? 'stake-error' : 'stake-limits'} onChange={(event) => setRaw(event.target.value)} />
			<small id="stake-limits" className="stake-hint">Minimum KES {MIN_STAKE} · Maximum KES {MAX_STAKE}</small>
			{(error || balanceError) && <p className="error" id="stake-error" role="alert">{error ?? balanceError}</p>}
			<div className="return-row"><span>{isCombined ? 'Combined simulated odds' : 'Simulated odds'}</span><strong>{selections.length ? odds.toFixed(2) : '—'}</strong></div>
			{isCombined && <div className="return-row"><span>Total virtual stake</span><strong>KES {Number.isFinite(totalStake) ? totalStake.toFixed(2) : '0.00'}</strong></div>}
			<div className="return-row payout-row"><span>Potential virtual return</span><strong>KES {selections.length && !error && !balanceError ? potentialPayout.toFixed(2) : '0.00'}</strong></div>
			{isCombined && <p className="multi-note">The ticket succeeds only if every selected outcome is correct.</p>}
			<button type="button" className="save-ticket-btn" disabled={!selections.length || !!error || selections.some(({ market }) => market.status !== 'Open')} onClick={() => onSave(stake, selections.length === 1 ? 'Single' : ticketType)}>Save ticket</button>
			<button type="button" className="primary-btn" disabled={!selections.length || !!error || !!balanceError || selections.some(({ market }) => market.status !== 'Open')} onClick={() => onPlace(stake, ticketType)}>Place virtual ticket</button>
			<p className="disclaimer">Simulation only · Virtual KES has no cash value. No money or prizes.</p>
		</section>
	);
}
