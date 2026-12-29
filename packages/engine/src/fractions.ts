export interface Fraction {
  n: number;
  d: number;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function simplify(frac: Fraction): Fraction {
  if (frac.d === 0) {
    throw new Error("Denominator cannot be 0");
  }
  const sign = frac.d < 0 ? -1 : 1;
  const n = frac.n * sign;
  const d = Math.abs(frac.d);
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
}

export function formatFraction(frac: Fraction, mixed = false): string {
  const s = simplify(frac);
  if (s.d === 1) {
    return String(s.n);
  }
  if (mixed && Math.abs(s.n) > s.d) {
    const sign = s.n < 0 ? "-" : "";
    const absN = Math.abs(s.n);
    const whole = Math.floor(absN / s.d);
    const rem = absN % s.d;
    if (rem === 0) {
      return `${sign}${whole}`;
    }
    return `${sign}${whole} ${rem}/${s.d}`;
  }
  return `${s.n}/${s.d}`;
}

export function addFrac(a: Fraction, b: Fraction): Fraction {
  return simplify({ n: a.n * b.d + b.n * a.d, d: a.d * b.d });
}

export function subFrac(a: Fraction, b: Fraction): Fraction {
  return simplify({ n: a.n * b.d - b.n * a.d, d: a.d * b.d });
}

export function mulFrac(a: Fraction, b: Fraction): Fraction {
  return simplify({ n: a.n * b.n, d: a.d * b.d });
}

export function divFrac(a: Fraction, b: Fraction): Fraction {
  if (b.n === 0) {
    throw new Error("Cannot divide by zero");
  }
  return simplify({ n: a.n * b.d, d: a.d * b.n });
}

export function fracValue(frac: Fraction): number {
  return frac.n / frac.d;
}

export function parseFraction(raw: string): Fraction | null {
  const text = raw.trim().replace(/,/g, "");
  if (!text) {
    return null;
  }

  const mixed = text.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) {
    const whole = Number(mixed[1]);
    const n = Number(mixed[2]);
    const d = Number(mixed[3]);
    if (!Number.isFinite(whole) || !Number.isFinite(n) || !Number.isFinite(d) || d === 0) {
      return null;
    }
    const sign = whole < 0 || Object.is(whole, -0) ? -1 : 1;
    return simplify({ n: sign * (Math.abs(whole) * d + n), d });
  }

  const improper = text.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (improper) {
    const n = Number(improper[1]);
    const d = Number(improper[2]);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) {
      return null;
    }
    return simplify({ n, d });
  }

  if (/^-?\d+$/.test(text)) {
    return { n: Number(text), d: 1 };
  }

  if (/^-?\d+\.\d+$/.test(text)) {
    const value = Number(text);
    if (!Number.isFinite(value)) {
      return null;
    }
    const decimals = text.split(".")[1]?.length ?? 0;
    const d = 10 ** decimals;
    return simplify({ n: Math.round(value * d), d });
  }

  return null;
}

export function fractionsEqual(a: Fraction, b: Fraction): boolean {
  const sa = simplify(a);
  const sb = simplify(b);
  return sa.n === sb.n && sa.d === sb.d;
}
