export type MarketStatus = 'Open' | 'Suspended' | 'Closed' | 'Settled';
export interface Outcome { id: string; label: string; odds: number }
export interface Market { id: string; title: string; category: string; location: string; status: MarketStatus; outcomes: Outcome[] }
export interface Prediction { id: string; market: string; outcome: string; stake: number; odds: number; potentialReturn: number; createdAt: string }
