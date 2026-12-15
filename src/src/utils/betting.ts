export const MIN_STAKE = 10;
export const MAX_STAKE = 1000;
export function validateStake(stake: number, balance: number): string | null {
  if (!Number.isFinite(stake)) return 'Enter a valid stake.';
  if (stake < MIN_STAKE || stake > MAX_STAKE) return `Stake must be between KES ${MIN_STAKE} and KES ${MAX_STAKE}.`;
  if (Math.round(stake * 100) !== stake * 100) return 'Use no more than two decimal places.';
  if (stake > balance) return 'Insufficient virtual balance.';
  return null;
}
export const potentialReturn = (stake: number, odds: number) => Math.round(stake * odds * 100) / 100;
