export type MarketStatus = 'Open' | 'Suspended' | 'Closed' | 'Settled';
export interface Outcome { id: string; label: string; odds: number }
export interface Market { id: string; title: string; category: string; location: string; status: MarketStatus; outcomes: Outcome[]; betCategory?: string }
export interface PredictionLeg { market: string; category: string; outcome: string; odds: number }
export interface Prediction { id: string; market: string; outcome: string; stake: number; odds: number; potentialReturn: number; createdAt: string; ticketType?: 'Single' | 'Multi'; legs?: PredictionLeg[] }
export interface SavedTicket { id: string; createdAt: string; stake: number; ticketType: 'Single' | 'Multi'; legs: PredictionLeg[] }
