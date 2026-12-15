import fs from 'node:fs/promises';

// Repackaged public 2022 IEBC register reference tables. The upstream project cites
// IEBC Gazette Notice 7290; this is a historical 2022 baseline, not 2027 data.
const DATA_ROOT = 'https://raw.githubusercontent.com/nyimbi/kenya_election_data_2022/main/data/processed/json';
const refsUrl = `${DATA_ROOT}/00_references_v101.json`;
const wardsUrl = `${DATA_ROOT}/ke_ge22_01_grv_caw_v100.json`;
const [refsResponse, wardsResponse] = await Promise.all([fetch(refsUrl), fetch(wardsUrl)]);
if (!refsResponse.ok || !wardsResponse.ok) {
  throw new Error(`Unable to retrieve the documented 2022 baseline (${refsResponse.status}, ${wardsResponse.status}).`);
}

const [refs, wardPayload] = await Promise.all([refsResponse.json(), wardsResponse.json()]);
const countyRows = Object.entries(refs.county)
  .filter(([id]) => Number(id) >= 1 && Number(id) <= 47)
  .map(([id, name]) => ({ code: String(id).padStart(3, '0'), name }));
const constituencyRows = Object.entries(refs.constituency)
  .filter(([, value]) => Number(value.countyCode) >= 1 && Number(value.countyCode) <= 47)
  .map(([id, value]) => ({ id, name: value.constituencyName, countyCode: String(value.countyCode).padStart(3, '0') }));
const constituencyIds = new Set(constituencyRows.map(({ id }) => id));
const wardRows = Object.entries(wardPayload.caw)
  .filter(([, value]) => Number(value.countyCode) >= 1 && Number(value.countyCode) <= 47 && constituencyIds.has(String(value.constituencyCode)))
  .map(([id, value]) => ({
    id,
    name: value.cawName,
    countyCode: String(value.countyCode).padStart(3, '0'),
    constituencyId: String(value.constituencyCode),
  }));

if (countyRows.length !== 47 || constituencyRows.length !== 290 || wardRows.length !== 1450) {
  throw new Error(`Unexpected baseline counts: ${countyRows.length} counties, ${constituencyRows.length} constituencies, ${wardRows.length} wards.`);
}

const metadata = {
  status: 'historical_2022_baseline',
  source: 'IEBC Gazette Notice No. 7290 (2022), repackaged by nyimbi/kenya_election_data_2022',
  sourceUrl: 'https://www.iebc.or.ke/uploads/resources/L7k6ob1bau.pdf',
  upstreamDataUrl: 'https://github.com/nyimbi/kenya_election_data_2022',
  disclaimer: 'Historical administrative hierarchy; not a 2027 register or polling-station assignment.',
};

await fs.writeFile('src/data/counties.json', `${JSON.stringify(countyRows, null, 2)}\n`);
await fs.writeFile('src/data/geography/counties.json', `${JSON.stringify({ ...metadata, counties: countyRows }, null, 2)}\n`);
await fs.writeFile('src/data/geography/constituencies.json', `${JSON.stringify({ ...metadata, expectedCount: 290, constituencies: constituencyRows }, null, 2)}\n`);
await fs.writeFile('src/data/geography/wards.json', `${JSON.stringify({ ...metadata, expectedCount: 1450, wards: wardRows }, null, 2)}\n`);

console.log(`Imported historical 2022 IEBC baseline: ${countyRows.length} counties, ${constituencyRows.length} constituencies, ${wardRows.length} wards.`);
console.log('Polling-station names/assignments are not included in this source; no station records were fabricated.');