import type { Prediction } from '../types/election';

const STORAGE_KEY = 'kwankura-prototype-v1';
const STARTING_BALANCE = 2_500;

export interface PrototypeState {
  balance: number;
  predictions: Prediction[];
}

const isPrediction = (value: unknown): value is Prediction => {
  if (!value || typeof value !== 'object') return false;
  const prediction = value as Partial<Prediction>;
  return typeof prediction.id === 'string'
    && typeof prediction.market === 'string'
    && typeof prediction.outcome === 'string'
    && typeof prediction.stake === 'number'
    && typeof prediction.odds === 'number'
    && typeof prediction.potentialReturn === 'number'
    && typeof prediction.createdAt === 'string';
};

export function loadPrototypeState(): PrototypeState {
  if (typeof window === 'undefined') return { balance: STARTING_BALANCE, predictions: [] };

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return { balance: STARTING_BALANCE, predictions: [] };

    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid saved prototype state');

    const state = parsed as Partial<PrototypeState>;
    if (typeof state.balance !== 'number' || !Number.isFinite(state.balance) || state.balance < 0) {
      throw new Error('Invalid saved wallet balance');
    }

    return {
      balance: state.balance,
      predictions: Array.isArray(state.predictions) ? state.predictions.filter(isPrediction) : [],
    };
  } catch {
    return { balance: STARTING_BALANCE, predictions: [] };
  }
}

export function savePrototypeState(state: PrototypeState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The app remains usable when browser storage is unavailable or full.
  }
}
