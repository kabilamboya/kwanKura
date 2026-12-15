import { describe, expect, it } from 'vitest';
import { combinedOdds, potentialReturn, validateStake } from './betting';

describe('virtual stake validation', () => {
	it('accepts a valid stake', () => expect(validateStake(100, 500)).toBeNull());
	it('rejects insufficient balance', () => expect(validateStake(100, 20)).toMatch(/Insufficient/));
	it('rejects zero', () => expect(validateStake(0, 500)).toMatch(/between/));
	it('calculates potential return', () => expect(potentialReturn(100, 2.5)).toBe(250));
	it('combines multiple odds into a rounded accumulator price', () => expect(combinedOdds([2.4, 1.8, 2.1])).toBe(9.07));
	it('returns zero for an empty or invalid multi', () => {
		expect(combinedOdds([])).toBe(0);
		expect(combinedOdds([2.4, 0])).toBe(0);
	});
});
