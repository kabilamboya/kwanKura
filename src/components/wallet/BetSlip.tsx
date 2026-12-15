import { useState } from 'react';
import type { Market, Outcome } from '../../types/election';
import { MAX_STAKE, MIN_STAKE, potentialReturn, validateStake } from '../../utils/betting';

export function BetSlip({ selection, balance, onPlace }: { selection: { market: Market; outcome: Outcome } | null; balance: number; onPlace: (stake: number) => void }) {
	const [raw, setRaw] = useState('50');
	const stake = raw.trim() === '' ? NaN : Number(raw);
	const error = validateStake(stake, balance);

	return (
		<section className="panel betslip" aria-label="Virtual prediction slip">
			<div className="section-heading"><h2>Virtual bet slip</h2><span className="pill green">SIMULATION</span></div>
			<p className="muted">Available demo balance</p>
			<div className="balance">KES {balance.toFixed(2)}</div>
			{selection ? (
				<div className="selection"><span>{selection.market.title}</span><strong>{selection.outcome.label} · {selection.outcome.odds.toFixed(2)}</strong></div>
			) : <p className="empty">Select an outcome from an open demo market.</p>}
			<label className="field-label" htmlFor="stake">Virtual stake (KES)</label>
			<input id="stake" type="number" min={MIN_STAKE} max={MAX_STAKE} step="0.01" value={raw} aria-describedby={error ? 'stake-error' : 'stake-limits'} onChange={(event) => setRaw(event.target.value)} />
			<small id="stake-limits" className="stake-hint">Minimum KES {MIN_STAKE} · Maximum KES {MAX_STAKE}</small>
			{error && <p className="error" id="stake-error" role="alert">{error}</p>}
			<div className="return-row"><span>Potential virtual return</span><strong>KES {selection && !error ? potentialReturn(stake, selection.outcome.odds).toFixed(2) : '0.00'}</strong></div>
			<button type="button" className="primary-btn" disabled={!selection || !!error || selection.market.status !== 'Open'} onClick={() => onPlace(stake)}>Place virtual prediction</button>
			<p className="disclaimer">Virtual KES only · No real money, prizes or election forecasts.</p>
		</section>
	);
}
