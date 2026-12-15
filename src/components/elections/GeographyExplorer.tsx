import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import counties from '../../data/counties.json';
import constituencyData from '../../data/geography/constituencies.json';
import wardData from '../../data/geography/wards.json';
import pollingStationData from '../../data/geography/pollingStations.json';

interface ConstituencyRecord {
  id: string;
  name: string;
  countyCode: string;
}

interface WardRecord {
  id: string;
  name: string;
  countyCode: string;
  constituencyId: string;
}

interface PollingStationRecord {
  id: string;
  name: string;
  countyCode: string;
  constituencyId: string;
  wardId: string;
}

const constituencies = (constituencyData.constituencies ?? []) as ConstituencyRecord[];
const wards = (wardData.wards ?? []) as WardRecord[];
const pollingStations = (pollingStationData.pollingStations ?? []) as PollingStationRecord[];
const primarySource = 'https://www.iebc.or.ke/uploads/resources/L7k6ob1bau.pdf';
const upstreamSource = 'https://github.com/nyimbi/kenya_election_data_2022';

export function GeographyExplorer() {
  const [searchParams] = useSearchParams();
  const [countyCode, setCountyCode] = useState(searchParams.get('county') ?? '001');
  const [constituencyId, setConstituencyId] = useState('');
  const [wardId, setWardId] = useState('');
  const [stationId, setStationId] = useState('');
  const [position, setPosition] = useState('Governor');
  const [submitted, setSubmitted] = useState(false);

  const selectedCounty = counties.find((county) => county.code === countyCode);
  const availableConstituencies = useMemo(
    () => constituencies.filter((constituency) => constituency.countyCode === countyCode),
    [countyCode],
  );
  const availableWards = useMemo(
    () => wards.filter((ward) => ward.countyCode === countyCode && ward.constituencyId === constituencyId),
    [countyCode, constituencyId],
  );
  const availableStations = useMemo(
    () => pollingStations.filter((station) => station.countyCode === countyCode && station.constituencyId === constituencyId && station.wardId === wardId),
    [countyCode, constituencyId, wardId],
  );
  const selectedConstituency = availableConstituencies.find((item) => item.id === constituencyId);
  const selectedWard = availableWards.find((item) => item.id === wardId);
  const selectedStation = availableStations.find((item) => item.id === stationId);
  const needsConstituency = position === 'Member of National Assembly' || position === 'Member of County Assembly';
  const needsWard = position === 'Member of County Assembly';
  const canExplore = position === 'President'
    || Boolean(selectedCounty && (!needsConstituency || selectedConstituency) && (!needsWard || selectedWard));

  function changeCounty(value: string) {
    setCountyCode(value);
    setConstituencyId('');
    setWardId('');
    setStationId('');
    setSubmitted(false);
  }

  function changeConstituency(value: string) {
    setConstituencyId(value);
    setWardId('');
    setStationId('');
    setSubmitted(false);
  }

  return (
    <section className="geography-explorer" aria-labelledby="geography-title">
      <div className="geography-intro">
        <span className="eyebrow">ELECTORAL AREAS · HISTORICAL REFERENCE</span>
        <h2 id="geography-title">Explore a contest by location</h2>
        <p className="muted">Choose an electoral position and narrow the area. The hierarchy is a historical 2022 reference and does not confirm 2027 polling places.</p>
      </div>

      <div className="geography-grid">
        <div className="panel geography-form">
          <label htmlFor="geo-position">Elective position</label>
          <select id="geo-position" value={position} onChange={(event) => { setPosition(event.target.value); setSubmitted(false); }}>
            <option>President</option>
            <option>Governor</option>
            <option>Senator</option>
            <option>Woman Representative</option>
            <option>Member of National Assembly</option>
            <option>Member of County Assembly</option>
          </select>

          <label htmlFor="geo-county">County</label>
          <select id="geo-county" value={countyCode} onChange={(event) => changeCounty(event.target.value)}>
            {counties.map((county) => <option value={county.code} key={county.code}>{county.name}</option>)}
          </select>

          <label htmlFor="geo-constituency">Constituency{needsConstituency ? ' · required for this position' : ''}</label>
          <select id="geo-constituency" value={constituencyId} disabled={!availableConstituencies.length} onChange={(event) => changeConstituency(event.target.value)}>
            <option value="">{availableConstituencies.length ? 'Select constituency' : 'Historical dataset unavailable'}</option>
            {availableConstituencies.map((constituency) => <option value={constituency.id} key={constituency.id}>{constituency.name}</option>)}
          </select>

          <label htmlFor="geo-ward">Ward{needsWard ? ' · required for this position' : ''}</label>
          <select id="geo-ward" value={wardId} disabled={!availableWards.length} onChange={(event) => { setWardId(event.target.value); setStationId(''); setSubmitted(false); }}>
            <option value="">{availableWards.length ? 'Select ward' : 'Select a constituency first'}</option>
            {availableWards.map((ward) => <option value={ward.id} key={ward.id}>{ward.name}</option>)}
          </select>

          <label htmlFor="geo-station">Polling station</label>
          <select id="geo-station" value={stationId} disabled={!availableStations.length} onChange={(event) => { setStationId(event.target.value); setSubmitted(false); }}>
            <option value="">{availableStations.length ? 'Select polling station' : 'No verified station list loaded'}</option>
            {availableStations.map((station) => <option value={station.id} key={station.id}>{station.name}</option>)}
          </select>

          <div className="geography-actions">
            <button type="button" className="secondary-btn" onClick={() => { changeCounty('001'); setPosition('Governor'); }}>Reset</button>
            <button type="button" className="primary-btn" disabled={!canExplore} onClick={() => setSubmitted(true)}>Preview contest</button>
          </div>
        </div>

        <aside className="panel geography-summary" aria-live="polite">
          <span className="pill green">2022 HISTORICAL GEOGRAPHY</span>
          <h3>Selected area</h3>
          <dl>
            <div><dt>Position</dt><dd>{position}</dd></div>
            <div><dt>County</dt><dd>{selectedCounty?.name ?? '—'}</dd></div>
            <div><dt>Constituency</dt><dd>{selectedConstituency?.name ?? '—'}</dd></div>
            <div><dt>Ward</dt><dd>{selectedWard?.name ?? '—'}</dd></div>
            <div><dt>Polling station</dt><dd>{selectedStation?.name ?? 'Not available'}</dd></div>
          </dl>
          {submitted && <p className="geography-preview" role="status">Contest area ready to explore. Candidate nominations and 2027 polling-place assignments have not been loaded.</p>}
          <p className="geography-source">Historical unit hierarchy is derived from the IEBC 2022 register Gazette reference via a documented public-data repackaging. Names and boundaries should be revalidated against current IEBC releases before 2027 use.</p>
          <div className="geography-source-links">
            <a href={primarySource} target="_blank" rel="noreferrer">IEBC Gazette Notice 7290 ↗</a>
            <a href={upstreamSource} target="_blank" rel="noreferrer">Data transformation and terms ↗</a>
          </div>
        </aside>
      </div>

      <p className="geography-data-note" role="note">
        {constituencies.length} constituencies · {wards.length} wards · {pollingStations.length} polling stations loaded. IEBC Gazette data discovered here provides the 2022 ward/constituency hierarchy, not a station directory; no polling-station names are guessed.
      </p>
    </section>
  );
}
