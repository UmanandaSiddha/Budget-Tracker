export function fmtMoney(
  n: number,
  currency: string = '₹',
  { compact = false, signed = false }: { compact?: boolean; signed?: boolean } = {},
): string {
  const abs = Math.abs(n);
  let s: string;
  if (compact && abs >= 100000) {
    if (abs >= 10000000) s = (abs / 10000000).toFixed(2) + ' Cr';
    else s = (abs / 100000).toFixed(2) + ' L';
  } else {
    s = abs.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }
  const sign = n < 0 ? '−' : signed ? '+' : '';
  return `${sign}${currency}${s}`;
}

export function fmtPct(n: number, digits: number = 1): string {
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}%`;
}

export function daysLeftInMonth(today: Date = new Date()): number {
  const last = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  return last - today.getDate() + 1;
}
