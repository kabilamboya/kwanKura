import { useState } from 'react';
import type { Market, Outcome } from '../../types/election';
import { combinedOdds, MAX_STAKE, MIN_STAKE, potentialReturn, validateStake } from '../../utils/betting';

type TicketPick = { market: Market; outcome: Outcome };
type TicketType = 'Single' | 'Multi';

export function BetSlip({ selections, balance, onRemove, onPlace, onSave }: { selections: TicketPick[]; balance: number; onRemove: (marketId: string) => void; onPlace: (stake: number, ticketType: TicketType) => void; onSave: (stake: number, ticketType: TicketType) => void }) {
	const [raw, setRaw] = useState('50');
	const [ticketType, setTicketType] = useState<TicketType>('Single');
	const stake = raw.trim() === '' ? NaN : Number(raw);
	const totalStake = ticketType === 'Single' ? stake * selections.length : stake;
	const error = validateStake(stake, balance);
	const balanceError = selections.length && totalStake > balance
		? ticketType === 'Single' && selections.length > 1
			? 'Insufficient virtual balance for all selected single bets.'
			: 'Insufficient virtual balance.'
		: null;
	const odds = combinedOdds(selections.map(({ outcome }) => outcome.odds));
	const isMulti = ticketType === 'Multi' && selections.length > 1;
	const potentialPayout = ticketType === 'Single'
		? selections.reduce((total, { outcome }) => total + potentialReturn(stake, outcome.odds), 0)
		: potentialReturn(stake, odds);

	return (
		<section className="panel betslip" aria-label="Virtual prediction slip">
			<div className="section-heading"><h2>Bet slip</h2><span className="pill green">VIRTUAL</span></div>
			<p className="muted">Available demo balance</p>
			<div className="balance">KES {balance.toFixed(2)}</div>
			{selections.length > 1 && <div className="ticket-mode" role="group" aria-label="Bet ticket type">
				<button type="button" aria-pressed={ticketType === 'Single'} className={ticketType === 'Single' ? 'selected' : ''} onClick={() => setTicketType('Single')}>Singles</button>
				<button type="button" aria-pressed={ticketType === 'Multi'} className={ticketType === 'Multi' ? 'selected' : ''} onClick={() => setTicketType('Multi')}>Multi</button>
			</div>}
			<div className="ticket-type" aria-live="polite">{selections.length ? ticketType === 'Single' ? `${selections.length} separate single bet${selections.length === 1 ? '' : 's'}` : `One multi · ${selections.length} picks` : 'No selections yet'}</div>
			{selections.length ? (
				<ol className="ticket-picks">
					{selections.map(({ market, outcome }) => (
						<li className="ticket-pick" key={market.id}>
							<div><span className="ticket-category">{market.betCategory ?? market.category}</span><strong>{outcome.label}</strong><small>{market.location} · Simulated odds {outcome.odds.toFixed(2)}</small></div>
							<button type="button" className="remove-pick" aria-label={`Remove ${outcome.label} from ticket`} onClick={() => onRemove(market.id)}>×</button>
						</li>
					))}
				</ol>
			) : <p className="empty">Select an outcome to start a single bet. Add picks from other categories to build a multi.</p>}
			<label className="field-label" htmlFor="stake">Virtual stake (KES){ticketType === 'Single' && selections.length > 1 ? ' · per single' : ''}</label>
			<input id="stake" type="number" min={MIN_STAKE} max={MAX_STAKE} step="0.01" value={raw} aria-describedby={error ? 'stake-error' : 'stake-limits'} onChange={(event) => setRaw(event.target.value)} />
			<small id="stake-limits" className="stake-hint">Minimum KES {MIN_STAKE} · Maximum KES {MAX_STAKE}</small>
			{(error || balanceError) && <p className="error" id="stake-error" role="alert">{error ?? balanceError}</p>}
			<div className="return-row"><span>{isMulti ? 'Combined simulated odds' : ticketType === 'Single' && selections.length > 1 ? 'Single odds' : 'Simulated odds'}</span><strong>{selections.length ? isMulti ? odds.toFixed(2) : selections.length === 1 ? odds.toFixed(2) : 'Per pick' : '—'}</strong></div>
			{ticketType === 'Single' && selections.length > 1 && <div className="return-row"><span>Total virtual stake</span><strong>KES {Number.isFinite(totalStake) ? totalStake.toFixed(2) : '0.00'}</strong></div>}
			<div className="return-row payout-row"><span>Potential virtual return</span><strong>KES {selections.length && !error && !balanceError ? potentialPayout.toFixed(2) : '0.00'}</strong></div>
			{isMulti && <p className="multi-note">This multi ticket only succeeds if every selected outcome is correct.</p>}
			<button type="button" className="save-ticket-btn" disabled={!selections.length || !!error || selections.some(({ market }) => market.status !== 'Open')} onClick={() => onSave(stake, selections.length === 1 ? 'Single' : ticketType)}>Save ticket</button>
			<button type="button" className="primary-btn" disabled={!selections.length || !!error || !!balanceError || selections.some(({ market }) => market.status !== 'Open')} onClick={() => onPlace(stake, selections.length === 1 ? 'Single' : ticketType)}>Place virtual {selections.length === 1 ? 'single' : ticketType === 'Multi' ? 'multi' : 'singles'}</button>
			<p className="disclaimer">Simulation only · Virtual KES has no cash value. No money or prizes.</p>
		</section>
	);
}
