import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { markets } from '../../data/mockElections';
import type { Market, Outcome } from '../../types/election';
import { BetSlip } from '../wallet/BetSlip';
import { MarketCard } from './MarketCard';
import { Page } from '../../pages/Pages';

type MarketFilter = 'All markets' | 'Presidential' | 'County offices' | 'Local seats';
export type MarketSelection = { market: Market; outcome: Outcome };

interface MarketDashboardProps {
  balance: number;
  selections: MarketSelection[];
  onSelect: (market: Market, outcome: Outcome) => void;
  onRemove: (marketId: string) => void;
  onPlace: (stake: number, ticketType: 'Single' | 'Multi') => void;
  onSave: (stake: number, ticketType: 'Single' | 'Multi') => void;
}

const filters: MarketFilter[] = ['All markets', 'Presidential', 'County offices', 'Local seats'];

export function MarketDashboard({ balance, selections, onSelect, onRemove, onPlace, onSave }: MarketDashboardProps) {
  const [filter, setFilter] = useState<MarketFilter>('All markets');
  const visibleMarkets = useMemo(() => markets.filter((market) => {
    if (filter === 'All markets') return true;
    if (filter === 'Presidential') return market.betCategory === 'President';
    if (filter === 'County offices') return ['Governor', 'Senator', 'Woman Representative'].includes(market.betCategory ?? '');
    return ['Member of National Assembly', 'Member of County Assembly'].includes(market.betCategory ?? '');
  }), [filter]);

  return (
    <Page title="Build your ticket." description="Pick one candidate in each category. One or more picks are handled automatically; all names and odds are illustrative demo data, not official nominations or forecasts.">
      <div className="stats">
        <div className="stat"><span>Election focus</span><strong>Kenya 2027</strong><small>General Election</small></div>
        <div className="stat"><span>Demo markets</span><strong>{markets.length}</strong><small>Illustrative scenarios</small></div>
        <div className="stat"><span>Virtual wallet</span><strong>KES {balance.toFixed(2)}</strong><small>No monetary value</small></div>
      </div>

      <div className="content-grid">
        <section aria-label="Simulated election markets">
          <div className="section-heading">
            <div><span className="eyebrow">KENYA 2027 · VIRTUAL BETTING</span><h2>Choose your outcomes</h2></div>
            <span className="pill green">SIMULATED ODDS</span>
          </div>
          <p className="ticket-rule muted">One pick per category. Add picks from different categories to include them together; choosing another pick in the same category replaces it.</p>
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
                selected={selections.map(({ market, outcome }) => `${market.id}:${outcome.id}`)}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
        <BetSlip selections={selections} balance={balance} onRemove={onRemove} onPlace={onPlace} onSave={onSave} />
      </div>

      <div className="panel bottom-banner">
        <div><strong>Election coverage &amp; results</strong><p className="muted">No official 2027 results are available in this prototype. Coverage and results remain separate from simulated markets.</p></div>
        <Link className="secondary-btn" to="/coverage">Explore coverage →</Link>
      </div>
    </Page>
  );
}
