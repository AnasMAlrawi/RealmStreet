export function calcPercentChange(currentPrice: number, previousClose: number): number {
  return ((currentPrice - previousClose) / previousClose) * 100;
}

export function formatPercentChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)}%`;
}
