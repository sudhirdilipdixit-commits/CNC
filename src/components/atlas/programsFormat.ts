// Shared fee/duration formatting for the Programs page — used by the route
// planner ticket, the mode cards, the compare table and the cost chart, so
// one source of truth keeps every occurrence of a figure in sync.

export function formatFeeAmount(n: number): string {
  if (n < 100000) return `${Math.round(n / 1000)}K`;
  const l = n / 100000;
  return `${l % 1 ? l.toFixed(1) : String(l)} L`;
}

export function formatFeeRange(min: number, max: number): string {
  if (min === max) return `₹${formatFeeAmount(min)}`;
  return `₹${formatFeeAmount(min)} – ${formatFeeAmount(max)}`;
}

export function formatFeeTick(n: number): string {
  return n === 0 ? "₹0" : `₹${formatFeeAmount(n)}`;
}

export function formatFeeWords(n: number): string {
  if (n < 100000) return `₹${n.toLocaleString("en-IN")}`;
  const l = n / 100000;
  return `₹${l % 1 ? l.toFixed(1) : String(l)} lakh`;
}

export function formatDurationRange(min: number, max: number): string {
  if (min === max) return `${min} months`;
  return `${min}–${max} months`;
}
