import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { markets } from '../../data/mockElections';
import type { Market, Outcome } from '../../types/election';
import { BetSlip } from '../wallet/BetSlip';
import { MarketCard } from './MarketCard';
import { Page } from '../../pages/Pages';

type MarketFilter = 'All markets' | 'Presidential' | 'County';
export type MarketSelection = { market: Market; outcome: Outcome } | null;

interface MarketDashboardProps {
  balance: number;
  selection: MarketSelection;
  onSelect: (market: Market, outcome: Outcome) => void;
  onPlace: (stake: number) => void;
}

const filters: MarketFilter[] = ['All markets', 'Presidential', 'County'];

export function MarketDashboard({ balance, selection, onSelect, onPlace }: MarketDashboardProps) {
  const [filter, setFilter] = useState<MarketFilter>('All markets');
  const visibleMarkets = useMemo(() => markets.filter((market) => {
    if (filter === 'All markets') return true;
    if (filter === 'Presidential') return market.category === 'Presidential';
    return market.category.startsWith('County');
  }), [filter]);

  return (
    <Page title="Election experience, reimagined." description="Explore fictional Kenya 2027 election markets with simulated odds and a virtual KES wallet. These examples are not polling, forecasts or official information.">
      <div className="stats">
        <div className="stat"><span>Election focus</span><strong>Kenya 2027</strong><small>General Election</small></div>
        <div className="stat"><span>Demo markets</span><strong>{markets.length}</strong><small>Fictional scenarios</small></div>
        <div className="stat"><span>Virtual wallet</span><strong>KES {balance.toFixed(2)}</strong><small>No monetary value</small></div>
      </div>

      <div className="content-grid">
        <section aria-label="Simulated election markets">
          <div className="section-heading">
            <div><span className="eyebrow">INTERACTIVE DEMO</span><h2>Prediction markets</h2></div>
            <span className="pill green">SIMULATED ODDS</span>
          </div>
          <div className="market-filters" role="group" aria-label="Filter markets">
            {filters.map((item) => (
              <button key={item} type="button" className={`market-filter${filter === item ? ' selected' : ''}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="market-list">
            {visibleMarkets.map((market) => (
              <MarketCard
                key={market.id}
                market={market}
                selected={selection ? `${selection.market.id}:${selection.outcome.id}` : undefined}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
        <BetSlip selection={selection} balance={balance} onPlace={onPlace} />
      </div>

      <div className="panel bottom-banner">
        <div><strong>Election coverage &amp; results</strong><p className="muted">No official 2027 results are available in this prototype. Coverage and results remain separate from simulated markets.</p></div>
        <Link className="secondary-btn" to="/coverage">Explore coverage →</Link>
      </div>
    </Page>
  );
}
