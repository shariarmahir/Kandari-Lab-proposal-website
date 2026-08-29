/** Bangladeshi money reads in lakh and crore, so the dashboard does too. */

export const LAKH = 100_000;
export const CRORE = 10_000_000;

/** 1234567 -> "12,34,567" (Indian/Bangladeshi digit grouping). */
export function groupBn(value: number): string {
  const neg = value < 0;
  const [whole, frac] = Math.abs(value).toFixed(0).split(".");
  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}` : last3;
  return `${neg ? "-" : ""}${grouped}${frac ? `.${frac}` : ""}`;
}

/** Full taka with grouping: "BDT 12,34,567". */
export function bdt(value: number, opts: { sign?: boolean } = {}): string {
  const s = `BDT ${groupBn(Math.abs(value))}`;
  if (value < 0) return `(${s})`;
  return opts.sign && value > 0 ? `+${s}` : s;
}

/** Compact taka for tiles and axes: "12.60 L", "2.81 Cr". */
export function bdtCompact(value: number, digits = 2): string {
  const abs = Math.abs(value);
  let s: string;
  if (abs >= CRORE) s = `BDT ${(abs / CRORE).toFixed(digits)} Cr`;
  else if (abs >= LAKH) s = `BDT ${(abs / LAKH).toFixed(digits)} L`;
  else if (abs >= 1000) s = `BDT ${(abs / 1000).toFixed(1)}k`;
  else s = `BDT ${abs.toFixed(0)}`;
  // Accounting convention, same as the workbook: negatives in parentheses.
  return value < 0 ? `(${s})` : s;
}

/**
 * Axis ticks must all share ONE unit, or a scale reads "75.0L" directly below
 * "1.5Cr" and the eye mis-ranks them. Pass the series max; get back a formatter
 * locked to the unit that max implies.
 */
export function axisMoneyFor(maxAbs: number): (value: number) => string {
  const unit = maxAbs >= CRORE ? CRORE : maxAbs >= LAKH ? LAKH : maxAbs >= 1000 ? 1000 : 1;
  const suffix = unit === CRORE ? "Cr" : unit === LAKH ? "L" : unit === 1000 ? "k" : "";
  const digits = unit === 1 ? 0 : 1;
  return (value: number) => {
    if (value === 0) return "0";
    const scaled = value / unit;
    return `${scaled.toFixed(digits)}${suffix}`;
  };
}

/** Convenience for one-off labels where a shared axis unit is not in play. */
export function axisMoney(value: number): string {
  return axisMoneyFor(Math.abs(value))(value);
}

export function inLakh(value: number, digits = 2): number {
  return Number((value / LAKH).toFixed(digits));
}

export function pct(value: number, digits = 1): string {
  return `${(value * 100).toFixed(digits)}%`;
}

export function multiple(value: number, digits = 2): string {
  return `${value.toFixed(digits)}x`;
}

export function count(value: number, digits = 0): string {
  return value.toLocaleString("en-IN", { maximumFractionDigits: digits });
}
