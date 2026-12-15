import { describe, expect, it } from 'vitest';
import { potentialReturn, validateStake } from './betting';
describe('virtual stake validation',()=>{it('accepts a valid stake',()=>expect(validateStake(100,500)).toBeNull());it('rejects insufficient balance',()=>expect(validateStake(100,20)).toMatch(/Insufficient/));it('rejects zero',()=>expect(validateStake(0,500)).toMatch(/between/));it('calculates potential return',()=>expect(potentialReturn(100,2.5)).toBe(250));});
