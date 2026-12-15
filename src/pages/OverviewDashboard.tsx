import { ArrowRight, BarChart3, CircleHelp, Users, Vote } from 'lucide-react';
import { Link } from 'react-router-dom';
import counties from '../data/counties.json';
import positions from '../data/electivePositions.json';
import { markets } from '../data/mockElections';
import './OverviewDashboard.css';

const positionNames: Record<string, string> = {
  president: 'President',
  governor: 'Governor',
  senator: 'Senator',
  member_national_assembly: 'National Assembly',
  woman_representative: 'Woman Representative',
  member_county_assembly: 'County Assembly',
};

const positionCategories: Record<string, string[]> = {
  president: ['President'],
  governor: ['Governor'],
  senator: ['Senator'],
  member_national_assembly: ['Member of National Assembly'],
  woman_representative: ['Woman Representative'],
  member_county_assembly: ['Member of County Assembly'],
};

const positionStats = positions.map((position) => ({
  id: position.id,
  name: positionNames[position.id] ?? position.id,
  candidateScenarios: markets
    .filter((market) => positionCategories[position.id]?.includes(market.betCategory ?? ''))
    .reduce((total, market) => total + market.outcomes.length, 0),
}));
const maxScenarios = Math.max(...positionStats.map(({ candidateScenarios }) => candidateScenarios), 1);
const topMarkets = [...markets].sort((a, b) => b.outcomes.length - a.outcomes.length).slice(0, 4);
const demoCandidates = markets.flatMap((market) => market.outcomes.map((outcome) => ({
  ...outcome,
  market: market.title,
  location: market.location,
  category: market.betCategory ?? market.category,
})));
const shortestOddsCandidate = [...demoCandidates].sort((a, b) => a.odds - b.odds)[0];
const openMarkets = markets.filter((market) => market.status === 'Open').length;
const totalCandidateScenarios = markets.reduce((total, market) => total + market.outcomes.length, 0);

export function OverviewDashboard() {
  return (
    <section className="overview-dashboard">
      <header className="overview-heading">
        <div>
          <span className="eyebrow">KWANKURA / KENYA 2027</span>
          <h1>Election overview</h1>
          <p>One place to explore the electoral landscape, demo markets, and verified results as they become available.</p>
        </div>
        <Link className="overview-action" to="/elections">Explore elections <ArrowRight size={16} /></Link>
      </header>

      <div className="overview-data-note" role="note">
        <CircleHelp size={17} />
        <span><strong>Data integrity:</strong> Candidate names and odds below are fictional demo data. No 2027 nominations or vote totals are loaded; market activity is not a poll.</span>
      </div>

      <div className="overview-kpis" aria-label="Election overview metrics">
        <article className="overview-kpi"><span><Vote size={16} /> Elective positions</span><strong>{positions.length}</strong><small>Across the national ballot</small></article>
        <article className="overview-kpi"><span><BarChart3 size={16} /> Demo election markets</span><strong>{markets.length}</strong><small>{openMarkets} open · simulated only</small></article>
        <article className="overview-kpi"><span><Users size={16} /> Candidate scenarios</span><strong>{totalCandidateScenarios}</strong><small>Fictional outcomes, not nominees</small></article>
        <article className="overview-kpi"><span><Vote size={16} /> Counties</span><strong>{counties.length}</strong><small>Historical electoral geography</small></article>
      </div>

      <div className="overview-chart-grid">
        <article className="panel overview-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">BALLOT BREAKDOWN</span><h2>Demo candidate scenarios by position</h2></div><span className="overview-tag">ILLUSTRATIVE</span></div>
          <p className="overview-caption">Count of fictional market outcomes currently configured for each elective position.</p>
          <div className="position-chart" role="img" aria-label={positionStats.map(({ name, candidateScenarios }) => `${name}: ${candidateScenarios} fictional candidate scenarios`).join('; ')}>
            {positionStats.map(({ id, name, candidateScenarios }) => (
              <div className="position-chart-row" key={id}>
                <span className="position-chart-label">{name}</span>
                <div className="position-chart-track"><span style={{ width: `${candidateScenarios / maxScenarios * 100}%` }} /></div>
                <strong>{candidateScenarios}</strong>
              </div>
            ))}
          </div>
          <div className="overview-chart-footnote">This chart measures demo-market coverage only—not candidate registrations, polling, or votes.</div>
        </article>

        <article className="panel overview-panel overview-results-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">OFFICIAL RESULTS</span><h2>Votes by candidate</h2></div><span className="overview-tag muted-tag">NOT REPORTED</span></div>
          <div className="results-empty-chart" aria-label="Candidate vote chart unavailable because no verified results are loaded">
            <div className="empty-chart-bars"><i /><i /><i /><i /><i /></div>
            <strong>No verified vote totals yet</strong>
            <span>Candidate vote data will appear here after sourced results are published.</span>
          </div>
          <Link className="overview-inline-link" to="/results">Go to results centre <ArrowRight size={14} /></Link>
        </article>

        <article className="panel overview-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">TOP ELECTIONS</span><h2>Most demo outcomes</h2></div><span className="overview-tag">MARKET COVERAGE</span></div>
          <p className="overview-caption">Ranked by the number of fictional outcomes in each market, not public support.</p>
          <div className="top-election-list">
            {topMarkets.map((market, index) => (
              <div className="top-election-row" key={market.id}>
                <span className="top-election-rank">0{index + 1}</span>
                <div><strong>{market.title}</strong><small>{market.location} · {market.status}</small></div>
                <b>{market.outcomes.length}<small> options</small></b>
              </div>
            ))}
          </div>
          <Link className="overview-inline-link" to="/">Browse demo markets <ArrowRight size={14} /></Link>
        </article>

        <article className="panel overview-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">CANDIDATE SNAPSHOT</span><h2>Demo odds leader</h2></div><span className="overview-tag">NOT A POLL</span></div>
          <p className="overview-caption">Lowest simulated odds among the current fictional market outcomes.</p>
          <div className="candidate-highlight"><div className="candidate-avatar">{shortestOddsCandidate.label.slice(-1)}</div><div><strong>{shortestOddsCandidate.label}</strong><span>{shortestOddsCandidate.category} · {shortestOddsCandidate.location}</span></div><b>{shortestOddsCandidate.odds.toFixed(2)}<small>demo odds</small></b></div>
          <div className="candidate-votes-note"><Vote size={16} /><span>Votes: <strong>not available</strong> — no verified candidates or result records are loaded.</span></div>
        </article>

        <article className="panel overview-panel overview-gender-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">REPRESENTATION</span><h2>Women vs. men candidates</h2></div><span className="overview-tag muted-tag">AWAITING DATA</span></div>
          <div className="gender-empty-state"><div className="gender-empty-icon"><Users size={24} /></div><div><strong>Ratio not available</strong><span>The candidate dataset has no verified nominee or gender records yet.</span></div></div>
          <p className="overview-chart-footnote">We won’t infer gender from names, party, or the office contested. The ratio will be calculated when sourced candidate data is available.</p>
        </article>

        <article className="panel overview-panel overview-status-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">DATA STATUS</span><h2>What’s available</h2></div></div>
          <div className="data-status-list">
            <div><span className="data-status-dot available" /><span>Electoral geography</span><strong>Available</strong></div>
            <div><span className="data-status-dot demo" /><span>Demo markets</span><strong>Simulated</strong></div>
            <div><span className="data-status-dot pending" /><span>Verified candidates</span><strong>Pending</strong></div>
            <div><span className="data-status-dot pending" /><span>Official vote totals</span><strong>Not reported</strong></div>
          </div>
          <Link className="overview-inline-link" to="/elections">Explore electoral areas <ArrowRight size={14} /></Link>
        </article>
      </div>
    </section>
  );
}
