export type Aggregate = { tested: number; resistant: number; susceptible: number; intermediate: number };
export function percentage(part: number, total: number): number | null {
  return total > 0 ? Math.round((part / total) * 1000) / 10 : null;
}
export function wilsonInterval(successes: number, total: number): [number, number] | null {
  if (total <= 0) return null;
  const z = 1.96, p = successes / total, d = 1 + z * z / total;
  const center = (p + z * z / (2 * total)) / d;
  const half = z * Math.sqrt((p * (1 - p) + z * z / (4 * total)) / total) / d;
  return [Math.max(0, Math.round((center - half) * 1000) / 10), Math.min(100, Math.round((center + half) * 1000) / 10)];
}
export function combine<T extends Aggregate>(rows: T[]): Aggregate {
  return rows.reduce((a, r) => ({ tested: a.tested + r.tested, resistant: a.resistant + r.resistant, susceptible: a.susceptible + r.susceptible, intermediate: a.intermediate + r.intermediate }), { tested: 0, resistant: 0, susceptible: 0, intermediate: 0 });
}
export function sampleWarning(tested: number): string | null {
  return tested < 30 ? `Small sample (n=${tested}). Interpret descriptively, not as a clinical recommendation.` : null;
}
export function formatPercent(value: number | null | undefined): string { return value == null ? '—' : `${value.toFixed(1)}%`; }
