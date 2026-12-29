import { fractionsEqual, parseFraction } from "./fractions.js";
import type { CheckResult, Question } from "./types.js";

function strip(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/\$/g, "")
    .replace(/−/g, "-")
    .replace(/×/g, "x")
    .replace(/\s+/g, " ");
}

function parseNumber(raw: string): number | null {
  const text = strip(raw).replace(/%/g, "");
  if (!text) {
    return null;
  }
  const frac = parseFraction(text);
  if (frac && text.includes("/")) {
    return frac.n / frac.d;
  }
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
}

function nearlyEqual(a: number, b: number): boolean {
  return Math.abs(a - b) < 1e-6;
}

function parseRemainder(raw: string): { q: number; r: number } | null {
  const text = strip(raw);
  const match = text.match(/^(-?\d+)\s*(?:r|rem|remainder)\s*(-?\d+)$/);
  if (match) {
    return { q: Number(match[1]), r: Number(match[2]) };
  }
  const pair = text.match(/^(-?\d+)\s+(\d+)$/);
  if (pair) {
    return { q: Number(pair[1]), r: Number(pair[2]) };
  }
  return null;
}

function parseRatio(raw: string): string | null {
  const text = strip(raw).replace(/\s+/g, "");
  const match = text.match(/^(\d+):(\d+)(?::(\d+))?$/);
  if (!match) {
    const n = parseNumber(text);
    return n === null ? null : String(n);
  }
  const parts = [Number(match[1]), Number(match[2])];
  if (match[3]) {
    parts.push(Number(match[3]));
  }
  const g = parts.reduce((acc, n) => {
    let x = acc;
    let y = n;
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  });
  return parts.map((n) => n / g).join(":");
}

export function checkAnswer(question: Question, raw: string): CheckResult {
  const expected = question.answer;
  const normalisedInput = strip(raw);

  if (!normalisedInput) {
    return { correct: false, normalised: "", expected };
  }

  switch (question.answerKind) {
    case "integer": {
      const got = parseNumber(raw);
      const want = Number(expected);
      const correct = got !== null && Number.isInteger(got) && got === want;
      return { correct, normalised: got === null ? normalisedInput : String(got), expected };
    }
    case "decimal": {
      const got = parseNumber(raw);
      const want = Number(expected);
      const correct = got !== null && nearlyEqual(got, want);
      return {
        correct,
        normalised: got === null ? normalisedInput : String(got),
        expected,
      };
    }
    case "fraction": {
      const got = parseFraction(raw);
      const want = parseFraction(expected);
      const correct = Boolean(got && want && fractionsEqual(got, want));
      return {
        correct,
        normalised: got ? `${got.n}/${got.d}` : normalisedInput,
        expected,
      };
    }
    case "remainder": {
      const got = parseRemainder(raw);
      const want = parseRemainder(expected);
      const correct = Boolean(got && want && got.q === want.q && got.r === want.r);
      return {
        correct,
        normalised: got ? `${got.q} r ${got.r}` : normalisedInput,
        expected,
      };
    }
    case "percent": {
      const got = parseNumber(raw);
      const want = parseNumber(expected);
      const correct = got !== null && want !== null && nearlyEqual(got, want);
      return { correct, normalised: got === null ? normalisedInput : String(got), expected };
    }
    case "ratio": {
      const got = parseRatio(raw);
      const want = parseRatio(expected);
      const gotNum = parseNumber(raw);
      const wantNum = parseNumber(expected);
      const numeric = gotNum !== null && wantNum !== null && nearlyEqual(gotNum, wantNum);
      const correct = Boolean((got && want && got === want) || numeric);
      return { correct, normalised: got ?? normalisedInput, expected };
    }
    case "yesno": {
      const yes = ["yes", "y", "true"];
      const no = ["no", "n", "false"];
      const got = yes.includes(normalisedInput)
        ? "yes"
        : no.includes(normalisedInput)
          ? "no"
          : normalisedInput;
      return { correct: got === expected, normalised: got, expected };
    }
    default:
      return { correct: false, normalised: normalisedInput, expected };
  }
}
