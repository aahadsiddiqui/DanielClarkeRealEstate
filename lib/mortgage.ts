/** Fixed-rate mortgage with monthly compounding. Bad or empty inputs are treated as zero. */
export function mortgage(price: number, down: number, annualRate: number, amortizationYears: number) {
  const safe = (n: number) => (isFinite(n) ? Math.max(0, n) : 0);
  const loan = Math.max(0, safe(price) - safe(down));
  const r = safe(annualRate) / 100 / 12;
  const years = Math.min(40, Math.max(1, Math.round(safe(amortizationYears))));
  const n = years * 12;
  const payment = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
  const balanceAt = (month: number) => {
    if (r === 0) return Math.max(0, loan - payment * month);
    const g = Math.pow(1 + r, month);
    return Math.max(0, loan * g - (payment * (g - 1)) / r);
  };
  return {
    loan,
    years,
    payment,
    totalPaid: payment * n,
    totalInterest: payment * n - loan,
    /** Remaining balance at the end of each year, starting at year 0. */
    balances: Array.from({ length: years + 1 }, (_, y) => balanceAt(y * 12)),
  };
}
