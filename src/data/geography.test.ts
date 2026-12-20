import { describe, expect, it } from 'vitest';
import counties from './counties.json';
import constituencyData from './geography/constituencies.json';
import wardData from './geography/wards.json';
import pollingStationData from './geography/pollingStations.json';
import candidateData from './elections/candidates.json';
import electivePositions from './electivePositions.json';

describe('historical electoral geography baseline', () => {
  it('contains the expected county, constituency, and ward hierarchy', () => {
    expect(counties).toHaveLength(47);
    expect(constituencyData.constituencies).toHaveLength(290);
    expect(wardData.wards).toHaveLength(1450);

    const constituencyIds = new Set(constituencyData.constituencies.map((item) => item.id));
    expect(wardData.wards.every((ward) => constituencyIds.has(ward.constituencyId))).toBe(true);
    expect(counties.every((county) => /^\d{3}$/.test(county.code))).toBe(true);
  });

  it('does not invent polling-station records when the imported source has none', () => {
    expect(pollingStationData.pollingStations).toEqual([]);
    expect(pollingStationData.status).toBe('not_published_in_imported_2022_source');
  });

  it('provides illustrative candidates for every elective position', () => {
    expect(candidateData.status).toBe('illustrative');

    const configuredPositionIds = new Set(electivePositions.map((position) => position.id));
    const candidatePositionIds = new Set(candidateData.candidates.map((candidate) => candidate.positionId));

    expect(candidateData.candidates.length).toBeGreaterThan(0);
    expect([...configuredPositionIds].every((positionId) => candidatePositionIds.has(positionId))).toBe(true);
    expect(candidateData.candidates.every((candidate) => candidate.odds > 1)).toBe(true);
    expect(candidateData.candidates.every((candidate) => candidate.name.trim().length > 0)).toBe(true);
  });
});
