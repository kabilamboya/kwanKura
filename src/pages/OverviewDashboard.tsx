import { useState } from 'react';
import { ArrowRight, BarChart3, CircleHelp, Users, Vote } from 'lucide-react';
import { Link } from 'react-router-dom';
import counties from '../data/counties.json';
import positions from '../data/electivePositions.json';
import { markets } from '../data/mockElections';
import './OverviewDashboard.css';
import './OverviewGender.css';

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
const marketCandidates = markets.flatMap((market) => market.outcomes.map((outcome) => ({
  ...outcome,
  market: market.title,
  location: market.location,
  category: market.betCategory ?? market.category,
})));
const shortestOddsCandidate = [...marketCandidates].sort((a, b) => a.odds - b.odds)[0];
const openMarkets = markets.filter((market) => market.status === 'Open').length;
const totalCandidateScenarios = markets.reduce((total, market) => total + market.outcomes.length, 0);
const candidateSubmissionKey = 'kwankura-candidate-submissions-v1';

function readSubmittedGenders(): string[] {
  try {
    const records: unknown = JSON.parse(window.localStorage.getItem(candidateSubmissionKey) ?? '[]');
    return Array.isArray(records)
      ? records.filter((record): record is { gender: string } => Boolean(record && typeof record === 'object' && 'gender' in record && typeof record.gender === 'string')).map(({ gender }) => gender)
      : [];
  } catch {
    return [];
  }
}

export function OverviewDashboard() {
  const [submittedGenders] = useState(readSubmittedGenders);
  const womenCount = submittedGenders.filter((gender) => gender === 'Woman').length;
  const menCount = submittedGenders.filter((gender) => gender === 'Man').length;
  const genderTotal = womenCount + menCount;
  const womenPercent = genderTotal ? Math.round((womenCount / genderTotal) * 100) : 0;
  const menPercent = genderTotal ? 100 - womenPercent : 0;
  const otherGenderCount = submittedGenders.length - genderTotal;

  return (
    <section className="overview-dashboard">
      <header className="overview-heading">
        <div>
          <span className="eyebrow">KWANKURA / KENYA 2027</span>
          <h1>Election overview</h1>
          <p>One place to explore the electoral landscape, illustrative scenarios, and verified results as they become available.</p>
        </div>
        <Link className="overview-action" to="/elections">Explore elections <ArrowRight size={16} /></Link>
      </header>

      <div className="overview-data-note" role="note">
        <CircleHelp size={17} />
        <span><strong>Data integrity:</strong> Candidate examples and odds are illustrative, not confirmed nominations. No 2027 vote totals are loaded; market activity is not a poll.</span>
      </div>

      <div className="overview-kpis" aria-label="Election overview metrics">
        <article className="overview-kpi"><span><Vote size={16} /> Elective positions</span><strong>{positions.length}</strong><small>Across the national ballot</small></article>
        <article className="overview-kpi"><span><BarChart3 size={16} /> Illustrative markets</span><strong>{markets.length}</strong><small>{openMarkets} open · simulated only</small></article>
        <article className="overview-kpi"><span><Users size={16} /> Candidate examples</span><strong>{totalCandidateScenarios}</strong><small>Illustrative outcomes, not confirmed nominees</small></article>
        <article className="overview-kpi"><span><Vote size={16} /> Counties</span><strong>{counties.length}</strong><small>Historical electoral geography</small></article>
      </div>

      <div className="overview-chart-grid">
        <article className="panel overview-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">BALLOT BREAKDOWN</span><h2>Illustrative candidate examples by position</h2></div><span className="overview-tag">ILLUSTRATIVE</span></div>
          <p className="overview-caption">Count of illustrative market outcomes currently configured for each elective position.</p>
          <div className="position-chart" role="img" aria-label={positionStats.map(({ name, candidateScenarios }) => `${name}: ${candidateScenarios} illustrative candidate examples`).join('; ')}>
            {positionStats.map(({ id, name, candidateScenarios }) => (
              <div className="position-chart-row" key={id}>
                <span className="position-chart-label">{name}</span>
                <div className="position-chart-track"><span style={{ width: `${candidateScenarios / maxScenarios * 100}%` }} /></div>
                <strong>{candidateScenarios}</strong>
              </div>
            ))}
          </div>
          <div className="overview-chart-footnote">This chart measures configured illustrative scenarios only—not candidate registrations, polling, or votes.</div>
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
          <div className="overview-panel-heading"><div><span className="eyebrow">TOP ELECTIONS</span><h2>Most listed outcomes</h2></div><span className="overview-tag">SCENARIO COVERAGE</span></div>
          <p className="overview-caption">Ranked by the number of illustrative outcomes in each market, not public support.</p>
          <div className="top-election-list">
            {topMarkets.map((market, index) => (
              <div className="top-election-row" key={market.id}>
                <span className="top-election-rank">0{index + 1}</span>
                <div><strong>{market.title}</strong><small>{market.location} · {market.status}</small></div>
                <b>{market.outcomes.length}<small> options</small></b>
              </div>
            ))}
          </div>
          <Link className="overview-inline-link" to="/">Browse illustrative markets <ArrowRight size={14} /></Link>
        </article>

        <article className="panel overview-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">CANDIDATE SNAPSHOT</span><h2>Lowest listed odds</h2></div><span className="overview-tag">NOT A POLL</span></div>
          <p className="overview-caption">Lowest simulated odds among the current illustrative market outcomes.</p>
          <div className="candidate-highlight"><div className="candidate-avatar">{shortestOddsCandidate.label.slice(-1)}</div><div><strong>{shortestOddsCandidate.label}</strong><span>{shortestOddsCandidate.category} · {shortestOddsCandidate.location}</span></div><b>{shortestOddsCandidate.odds.toFixed(2)}<small>simulated odds</small></b></div>
          <div className="candidate-votes-note"><Vote size={16} /><span>Votes: <strong>not available</strong> — no verified candidates or result records are loaded.</span></div>
        </article>

        <article className="panel overview-panel overview-gender-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">REPRESENTATION</span><h2>Women vs. men submissions</h2></div><span className="overview-tag muted-tag">UNVERIFIED SUBMISSIONS</span></div>
          {genderTotal > 0 ? <>
            <div className="gender-submission-ratio" role="img" aria-label={`Among locally submitted women and men candidates, ${womenCount} women (${womenPercent}%) and ${menCount} men (${menPercent}%).`}>
              <div className="gender-ratio-track"><span style={{ width: `${womenPercent}%` }} /></div>
              <div className="gender-ratio-labels"><span>Women <strong>{womenCount}</strong> · {womenPercent}%</span><span>Men <strong>{menCount}</strong> · {menPercent}%</span></div>
            </div>
            <p className="overview-chart-footnote">Based on {genderTotal} locally stored user submission{genderTotal === 1 ? '' : 's'}; not verified candidate nominations.{otherGenderCount > 0 ? ` ${otherGenderCount} additional submission${otherGenderCount === 1 ? '' : 's'} with another gender selection are excluded from this women-versus-men comparison.` : ''}</p>
          </> : <>
            <div className="gender-empty-state"><div className="gender-empty-icon"><Users size={24} /></div><div><strong>Ratio not available</strong><span>No woman or man candidate details have been submitted in this browser.</span></div></div>
            <p className="overview-chart-footnote">The comparison will use only gender details users submit; it will not infer gender from a name or office.</p>
          </>}
        </article>

        <article className="panel overview-panel overview-status-panel">
          <div className="overview-panel-heading"><div><span className="eyebrow">DATA STATUS</span><h2>What’s available</h2></div></div>
          <div className="data-status-list">
            <div><span className="data-status-dot available" /><span>Electoral geography</span><strong>Available</strong></div>
            <div><span className="data-status-dot simulated" /><span>Illustrative markets</span><strong>Simulated</strong></div>
            <div><span className="data-status-dot pending" /><span>Verified candidates</span><strong>Pending</strong></div>
            <div><span className="data-status-dot pending" /><span>Official vote totals</span><strong>Not reported</strong></div>
          </div>
          <Link className="overview-inline-link" to="/elections">Explore electoral areas <ArrowRight size={14} /></Link>
        </article>
      </div>
    </section>
  );
}
