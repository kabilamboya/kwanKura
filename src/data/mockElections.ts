import candidatesData from './elections/candidates.json';
import type { Market } from '../types/election';

interface CandidateRecord {
  id: string;
  name: string;
  positionId: string;
  positionName: string;
  scopeLevel: 'national' | 'county' | 'constituency' | 'ward';
  location: string;
  odds: number;
}

const positionLabels: Record<string, { category: string; betCategory: string }> = {
  president: { category: 'Presidential', betCategory: 'President' },
  governor: { category: 'County · Governor', betCategory: 'Governor' },
  senator: { category: 'County · Senator', betCategory: 'Senator' },
  member_national_assembly: { category: 'National Assembly · MP', betCategory: 'Member of National Assembly' },
  woman_representative: { category: 'County · Woman Representative', betCategory: 'Woman Representative' },
  member_county_assembly: { category: 'County Assembly · MCA', betCategory: 'Member of County Assembly' },
};

const candidates = (candidatesData.candidates ?? []) as CandidateRecord[];
const marketGroups = new Map<string, CandidateRecord[]>();

for (const candidate of candidates) {
  const key = `${candidate.positionId}:${candidate.location}`;
  const group = marketGroups.get(key) ?? [];
  group.push(candidate);
  marketGroups.set(key, group);
}

export const markets: Market[] = Array.from(marketGroups.entries()).map(([key, group]) => {
  const [positionId] = key.split(':');
  const sample = group[0];
  const position = positionLabels[positionId] ?? {
    category: sample.positionName,
    betCategory: sample.positionName,
  };
  const locationSuffix = sample.location === 'Nationwide' ? 'Kenya' : sample.location;

  return {
    id: `market-${group.map((candidate) => candidate.id).join('-')}`,
    title: `${sample.positionName} contest · ${locationSuffix}`,
    category: position.category,
    betCategory: position.betCategory,
    location: sample.location,
    status: 'Open',
    outcomes: group.map((candidate) => ({
      id: candidate.id,
      label: candidate.name,
      odds: candidate.odds,
    })),
  };
});
