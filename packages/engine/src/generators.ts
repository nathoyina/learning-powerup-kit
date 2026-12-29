import {
  addFrac,
  formatFraction,
  gcd,
  lcm,
  mulFrac,
  simplify,
  subFrac,
  type Fraction,
} from "./fractions.js";
import type { Rng } from "./rng.js";
import type { Difficulty, Question, Topic } from "./types.js";

let questionSeq = 0;

function qid(): string {
  questionSeq += 1;
  return `q_${Date.now().toString(36)}_${questionSeq}`;
}

function makeQuestion(
  topic: Topic,
  difficulty: Difficulty,
  prompt: string,
  answer: string,
  extra?: Partial<Question>,
): Question {
  return {
    id: qid(),
    topicId: topic.id,
    level: topic.level,
    prompt,
    answer,
    answerKind: topic.answerKind,
    difficulty,
    ...extra,
  };
}

function scale(difficulty: Difficulty, easy: number, hard: number): number {
  return Math.round(easy + ((hard - easy) * (difficulty - 1)) / 4);
}

function addPair(rng: Rng, maxSum: number, difficulty: Difficulty): [number, number, number] {
  const cap = Math.max(2, scale(difficulty, Math.min(10, maxSum), maxSum));
  const a = rng.int(0, cap);
  const b = rng.int(0, Math.max(0, cap - a));
  return [a, b, a + b];
}

function subPair(rng: Rng, maxMinuend: number, difficulty: Difficulty): [number, number, number] {
  const cap = Math.max(2, scale(difficulty, Math.min(10, maxMinuend), maxMinuend));
  const a = rng.int(1, cap);
  const b = rng.int(0, a);
  return [a, b, a - b];
}

function relatedDenominators(rng: Rng): [number, number] {
  const small = rng.pick([2, 3, 4, 5, 6]);
  const factor = rng.pick([2, 3]);
  const large = small * factor;
  if (large > 12) {
    return [small, small * 2];
  }
  return rng.bool() ? [small, large] : [large, small];
}

function unlikeDenominators(rng: Rng): [number, number] {
  for (let i = 0; i < 20; i += 1) {
    const a = rng.int(2, 12);
    const b = rng.int(2, 12);
    if (a !== b && lcm(a, b) <= 24) {
      return [a, b];
    }
  }
  return [3, 4];
}

function properFrac(rng: Rng, d: number, allowZero = false): Fraction {
  const n = rng.int(allowZero ? 0 : 1, d - 1);
  return { n, d };
}

function formatDecimal(value: number, places = 2): string {
  const rounded = Number(value.toFixed(places));
  return String(rounded);
}

export function generateForTopic(topic: Topic, difficulty: Difficulty, rng: Rng): Question {
  switch (topic.id) {
    case "p1-add-within-20": {
      const [a, b, sum] = addPair(rng, 20, difficulty);
      return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(sum), {
        meta: { a, b },
      });
    }
    case "p1-sub-within-20": {
      const [a, b, diff] = subPair(rng, 20, difficulty);
      return makeQuestion(topic, difficulty, `${a} − ${b} = ?`, String(diff), {
        meta: { a, b },
      });
    }
    case "p1-add-within-100": {
      const [a, b, sum] = addPair(rng, 100, difficulty);
      return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(sum), {
        meta: { a, b },
      });
    }
    case "p1-sub-within-100": {
      const [a, b, diff] = subPair(rng, 100, difficulty);
      return makeQuestion(topic, difficulty, `${a} − ${b} = ?`, String(diff), {
        meta: { a, b },
      });
    }
    case "p1-mul-within-40": {
      const a = rng.int(1, scale(difficulty, 4, 8));
      const maxB = Math.max(1, Math.floor(40 / a));
      const b = rng.int(1, Math.min(maxB, scale(difficulty, 4, 10)));
      return makeQuestion(topic, difficulty, `${a} × ${b} = ?`, String(a * b), {
        meta: { a, b },
      });
    }
    case "p1-div-within-20": {
      const divisor = rng.int(1, scale(difficulty, 4, 5));
      const quotient = rng.int(1, Math.max(1, Math.floor(20 / divisor)));
      const dividend = divisor * quotient;
      return makeQuestion(topic, difficulty, `${dividend} ÷ ${divisor} = ?`, String(quotient), {
        meta: { dividend, divisor },
      });
    }
    case "p2-add-within-1000": {
      const max = scale(difficulty, 200, 1000);
      const a = rng.int(10, max - 10);
      const b = rng.int(10, Math.max(10, max - a));
      return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(a + b), {
        meta: { a, b },
      });
    }
    case "p2-sub-within-1000": {
      const max = scale(difficulty, 200, 1000);
      const a = rng.int(20, max);
      const b = rng.int(10, a);
      return makeQuestion(topic, difficulty, `${a} − ${b} = ?`, String(a - b), {
        meta: { a, b },
      });
    }
    case "p2-mul-tables": {
      const table = rng.pick([2, 3, 4, 5, 10]);
      const n = rng.int(1, scale(difficulty, 6, 10));
      const swap = rng.bool();
      const left = swap ? n : table;
      const right = swap ? table : n;
      return makeQuestion(topic, difficulty, `${left} × ${right} = ?`, String(left * right), {
        meta: { table, n },
      });
    }
    case "p2-div-tables": {
      const table = rng.pick([2, 3, 4, 5, 10]);
      const n = rng.int(1, scale(difficulty, 6, 10));
      const product = table * n;
      const divideByTable = rng.bool();
      const divisor = divideByTable ? table : n;
      const quotient = divideByTable ? n : table;
      return makeQuestion(topic, difficulty, `${product} ÷ ${divisor} = ?`, String(quotient), {
        meta: { product, divisor },
      });
    }
    case "p2-frac-add-like": {
      const d = rng.int(3, 12);
      const a = rng.int(1, d - 2);
      const b = rng.int(1, d - a);
      const sum = addFrac({ n: a, d }, { n: b, d });
      return makeQuestion(
        topic,
        difficulty,
        `${a}/${d} + ${b}/${d} = ?`,
        formatFraction(sum),
        { meta: { a, b, d }, hint: "Same bottom number: add the top numbers." },
      );
    }
    case "p2-frac-sub-like": {
      const d = rng.int(3, 12);
      const a = rng.int(2, d);
      const b = rng.int(1, a);
      const diff = subFrac({ n: a, d }, { n: b, d });
      return makeQuestion(
        topic,
        difficulty,
        `${a}/${d} − ${b}/${d} = ?`,
        formatFraction(diff),
        { meta: { a, b, d } },
      );
    }
    case "p3-add-within-10000": {
      const max = scale(difficulty, 2000, 10000);
      const a = rng.int(100, max - 100);
      const b = rng.int(50, Math.max(50, max - a));
      return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(a + b), {
        meta: { a, b },
      });
    }
    case "p3-sub-within-10000": {
      const max = scale(difficulty, 2000, 10000);
      const a = rng.int(200, max);
      const b = rng.int(50, a);
      return makeQuestion(topic, difficulty, `${a} − ${b} = ?`, String(a - b), {
        meta: { a, b },
      });
    }
    case "p3-mul-tables": {
      const table = rng.pick([6, 7, 8, 9]);
      const n = rng.int(1, scale(difficulty, 6, 10));
      return makeQuestion(topic, difficulty, `${table} × ${n} = ?`, String(table * n), {
        meta: { table, n },
      });
    }
    case "p3-div-remainder": {
      const divisor = rng.int(3, scale(difficulty, 6, 9));
      const quotient = rng.int(2, scale(difficulty, 6, 12));
      const remainder = rng.int(1, divisor - 1);
      const dividend = divisor * quotient + remainder;
      return makeQuestion(
        topic,
        difficulty,
        `${dividend} ÷ ${divisor} = ?  (write like 5 r 2)`,
        `${quotient} r ${remainder}`,
        { meta: { dividend, divisor, quotient, remainder } },
      );
    }
    case "p3-mul-3by1": {
      const digits = difficulty <= 2 ? 2 : 3;
      const a = rng.int(digits === 2 ? 12 : 102, digits === 2 ? 99 : 999);
      const b = rng.int(2, scale(difficulty, 5, 9));
      return makeQuestion(topic, difficulty, `${a} × ${b} = ?`, String(a * b), {
        meta: { a, b },
      });
    }
    case "p3-div-3by1": {
      const divisor = rng.int(2, 9);
      const quotient = rng.int(12, difficulty <= 2 ? 40 : 120);
      const dividend = divisor * quotient;
      return makeQuestion(topic, difficulty, `${dividend} ÷ ${divisor} = ?`, String(quotient), {
        meta: { dividend, divisor },
      });
    }
    case "p3-frac-simplify": {
      const simple = properFrac(rng, rng.int(3, 8));
      const factor = rng.int(2, 4);
      const n = simple.n * factor;
      const d = simple.d * factor;
      const simplified = simplify({ n, d });
      return makeQuestion(
        topic,
        difficulty,
        `Write ${n}/${d} in simplest form.`,
        formatFraction(simplified),
        { meta: { n, d } },
      );
    }
    case "p3-frac-add-related": {
      const [d1, d2] = relatedDenominators(rng);
      const f1 = { n: 1, d: d1 };
      const f2 = { n: 1, d: d2 };
      const sum = addFrac(f1, f2);
      return makeQuestion(
        topic,
        difficulty,
        `${f1.n}/${f1.d} + ${f2.n}/${f2.d} = ?`,
        formatFraction(sum),
        { meta: { d1, d2 } },
      );
    }
    case "p3-frac-sub-related": {
      const [d1, d2] = relatedDenominators(rng);
      let left = properFrac(rng, Math.max(d1, d2));
      let right = properFrac(rng, Math.min(d1, d2));
      if (left.n / left.d < right.n / right.d) {
        [left, right] = [
          { n: right.n, d: right.d },
          { n: left.n, d: left.d },
        ];
      }
      const diff = subFrac(left, right);
      return makeQuestion(
        topic,
        difficulty,
        `${left.n}/${left.d} − ${right.n}/${right.d} = ?`,
        formatFraction(diff),
        { meta: { d1: left.d, d2: right.d } },
      );
    }
    case "p4-four-ops": {
      const kind = rng.pick(["mul", "div"] as const);
      if (kind === "mul") {
        const a = rng.int(difficulty <= 2 ? 12 : 102, difficulty <= 3 ? 999 : 9999);
        const b = difficulty >= 4 ? rng.int(11, 25) : rng.int(3, 9);
        return makeQuestion(topic, difficulty, `${a} × ${b} = ?`, String(a * b), {
          meta: { a, b, kind },
        });
      }
      const divisor = rng.int(3, 9);
      const quotient = rng.int(20, difficulty >= 4 ? 800 : 200);
      const dividend = divisor * quotient;
      return makeQuestion(topic, difficulty, `${dividend} ÷ ${divisor} = ?`, String(quotient), {
        meta: { dividend, divisor, kind },
      });
    }
    case "p4-factors-multiples": {
      const askFactor = rng.bool();
      const small = rng.int(2, 9);
      if (askFactor) {
        const yes = rng.bool();
        const n = yes ? small * rng.int(2, Math.floor(100 / small)) : small * rng.int(2, 10) + 1;
        const answer = n % small === 0 ? "yes" : "no";
        return makeQuestion(
          topic,
          difficulty,
          `Is ${small} a factor of ${n}? (yes/no)`,
          answer,
          { meta: { small, n, askFactor: true } },
        );
      }
      const yes = rng.bool();
      const n = yes ? small * rng.int(2, 12) : small * rng.int(2, 12) + rng.int(1, small - 1);
      const answer = n % small === 0 ? "yes" : "no";
      return makeQuestion(
        topic,
        difficulty,
        `Is ${n} a multiple of ${small}? (yes/no)`,
        answer,
        { meta: { small, n, askFactor: false } },
      );
    }
    case "p4-frac-add-unlike": {
      const [d1, d2] = unlikeDenominators(rng);
      const f1 = properFrac(rng, d1);
      const f2 = properFrac(rng, d2);
      const sum = addFrac(f1, f2);
      return makeQuestion(
        topic,
        difficulty,
        `${f1.n}/${f1.d} + ${f2.n}/${f2.d} = ?`,
        formatFraction(sum),
        { meta: { d1, d2 } },
      );
    }
    case "p4-frac-sub-unlike": {
      const [d1, d2] = unlikeDenominators(rng);
      let f1 = properFrac(rng, d1);
      let f2 = properFrac(rng, d2);
      if (f1.n / f1.d < f2.n / f2.d) {
        [f1, f2] = [f2, f1];
      }
      const diff = subFrac(f1, f2);
      return makeQuestion(
        topic,
        difficulty,
        `${f1.n}/${f1.d} − ${f2.n}/${f2.d} = ?`,
        formatFraction(diff),
        { meta: { d1: f1.d, d2: f2.d } },
      );
    }
    case "p4-frac-mixed": {
      const d = rng.int(2, 9);
      const whole = rng.int(1, 5);
      const n = rng.int(1, d - 1);
      const improper = whole * d + n;
      if (rng.bool()) {
        return makeQuestion(
          topic,
          difficulty,
          `Write ${whole} ${n}/${d} as an improper fraction.`,
          `${improper}/${d}`,
          { meta: { whole, n, d, toImproper: true } },
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `Write ${improper}/${d} as a mixed number.`,
        `${whole} ${n}/${d}`,
        { meta: { whole, n, d, toImproper: false } },
      );
    }
    case "p4-decimal-add-sub": {
      const places = difficulty <= 2 ? 1 : 2;
      const denom = places === 1 ? 10 : 100;
      const aVal = Number((rng.int(11, scale(difficulty, 90, 500)) / denom).toFixed(places));
      const bVal = Number((rng.int(5, scale(difficulty, 40, 200)) / denom).toFixed(places));
      if (rng.bool()) {
        const sum = Number((aVal + bVal).toFixed(places));
        return makeQuestion(
          topic,
          difficulty,
          `${formatDecimal(aVal, places)} + ${formatDecimal(bVal, places)} = ?`,
          formatDecimal(sum, places),
          { meta: { aVal, bVal } },
        );
      }
      const left = Math.max(aVal, bVal);
      const right = Math.min(aVal, bVal);
      const diff = Number((left - right).toFixed(places));
      return makeQuestion(
        topic,
        difficulty,
        `${formatDecimal(left, places)} − ${formatDecimal(right, places)} = ?`,
        formatDecimal(diff, places),
        { meta: { left, right } },
      );
    }
    case "p4-decimal-mul-div": {
      const places = difficulty <= 2 ? 1 : 2;
      const whole = rng.int(2, 9);
      const decimal = Number(
        (rng.int(11, scale(difficulty, 40, 90)) / (places === 1 ? 10 : 100)).toFixed(places),
      );
      if (rng.bool()) {
        const product = Number((decimal * whole).toFixed(places));
        return makeQuestion(
          topic,
          difficulty,
          `${formatDecimal(decimal, places)} × ${whole} = ?`,
          formatDecimal(product, places),
          { meta: { decimal, whole } },
        );
      }
      const product = Number((decimal * whole).toFixed(places));
      return makeQuestion(
        topic,
        difficulty,
        `${formatDecimal(product, places)} ÷ ${whole} = ?`,
        formatDecimal(decimal, places),
        { meta: { product, whole } },
      );
    }
    case "p5-order-ops": {
      const a = rng.int(2, 9);
      const b = rng.int(2, 9);
      const c = rng.int(2, 9);
      const variant = rng.int(0, 2);
      if (variant === 0) {
        return makeQuestion(topic, difficulty, `${a} + ${b} × ${c} = ?`, String(a + b * c), {
          hint: "Multiply before you add.",
        });
      }
      if (variant === 1) {
        return makeQuestion(topic, difficulty, `(${a} + ${b}) × ${c} = ?`, String((a + b) * c), {
          hint: "Do the brackets first.",
        });
      }
      const product = b * c;
      return makeQuestion(topic, difficulty, `${a} × ${b} + ${c} = ?`, String(product + c));
    }
    case "p5-frac-mixed-add-sub": {
      const d = rng.pick([2, 3, 4, 5, 6, 8]);
      const w1 = rng.int(1, 4);
      const w2 = rng.int(1, 3);
      const n1 = rng.int(1, d - 1);
      const n2 = rng.int(1, d - 1);
      const left = { n: w1 * d + n1, d };
      const right = { n: w2 * d + n2, d };
      if (rng.bool()) {
        const sum = addFrac(left, right);
        return makeQuestion(
          topic,
          difficulty,
          `${w1} ${n1}/${d} + ${w2} ${n2}/${d} = ?`,
          formatFraction(sum, true),
          { hint: "You may answer as a mixed number or an improper fraction." },
        );
      }
      const bigger = left.n >= right.n ? left : right;
      const smaller = left.n >= right.n ? right : left;
      const bw = Math.floor(bigger.n / d);
      const bn = bigger.n % d;
      const sw = Math.floor(smaller.n / d);
      const sn = smaller.n % d;
      const diff = subFrac(bigger, smaller);
      return makeQuestion(
        topic,
        difficulty,
        `${bw} ${bn}/${d} − ${sw} ${sn}/${d} = ?`,
        formatFraction(diff, true),
      );
    }
    case "p5-frac-mul": {
      if (rng.bool()) {
        const whole = rng.int(2, 8);
        const d = rng.int(2, 9);
        const n = rng.int(1, d - 1);
        const product = mulFrac({ n: whole, d: 1 }, { n, d });
        return makeQuestion(
          topic,
          difficulty,
          `${whole} × ${n}/${d} = ?`,
          formatFraction(product, true),
        );
      }
      const d1 = rng.int(2, 8);
      const d2 = rng.int(2, 8);
      const f1 = properFrac(rng, d1);
      const f2 = properFrac(rng, d2);
      const product = mulFrac(f1, f2);
      return makeQuestion(
        topic,
        difficulty,
        `${f1.n}/${f1.d} × ${f2.n}/${f2.d} = ?`,
        formatFraction(product),
      );
    }
    case "p5-decimal-powers": {
      const places = rng.int(1, 3);
      const raw = rng.int(12, 987);
      const decimal = Number((raw / 10 ** places).toFixed(places));
      const power = rng.pick([10, 100, 1000]);
      if (rng.bool()) {
        return makeQuestion(
          topic,
          difficulty,
          `${decimal} × ${power} = ?`,
          String(Number((decimal * power).toFixed(6))),
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `${decimal} ÷ ${power} = ?`,
        String(Number((decimal / power).toFixed(6))),
      );
    }
    case "p5-percentage": {
      const percent = rng.pick([10, 20, 25, 50, 5, 15, 30]);
      const whole = rng.pick([20, 40, 50, 80, 100, 200, 10, 60]);
      const part = (percent / 100) * whole;
      if (rng.bool()) {
        return makeQuestion(
          topic,
          difficulty,
          `What is ${percent}% of ${whole}?`,
          String(part),
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `A $${whole} pizza is ${percent}% off. How many dollars do you save?`,
        String(part),
      );
    }
    case "p5-rate": {
      const units = rng.int(2, 8);
      const rate = rng.int(3, 12);
      const total = units * rate;
      const variant = rng.int(0, 2);
      if (variant === 0) {
        return makeQuestion(
          topic,
          difficulty,
          `${units} notebooks cost $${total}. What is the cost of 1 notebook?`,
          String(rate),
        );
      }
      if (variant === 1) {
        return makeQuestion(
          topic,
          difficulty,
          `A printer prints ${rate} pages each minute. How many pages in ${units} minutes?`,
          String(total),
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `${total} km in ${units} hours. How many km per hour?`,
        String(rate),
      );
    }
    case "p6-frac-div": {
      if (rng.bool()) {
        const d = rng.int(2, 8);
        const n = rng.int(1, d - 1);
        const whole = rng.int(2, 6);
        const result = simplify({ n, d: d * whole });
        return makeQuestion(
          topic,
          difficulty,
          `${n}/${d} ÷ ${whole} = ?`,
          formatFraction(result),
        );
      }
      const d1 = rng.int(2, 6);
      const n1 = rng.int(1, d1);
      const d2 = rng.int(2, 6);
      const n2 = rng.int(1, d2 - 1);
      const result = simplify({ n: n1 * d2, d: d1 * n2 });
      return makeQuestion(
        topic,
        difficulty,
        `${n1}/${d1} ÷ ${n2}/${d2} = ?`,
        formatFraction(result, true),
      );
    }
    case "p6-percentage": {
      const percent = rng.pick([10, 20, 25, 50, 5]);
      if (rng.bool()) {
        const whole = rng.pick([40, 50, 80, 100, 200, 60]);
        const part = (percent / 100) * whole;
        return makeQuestion(
          topic,
          difficulty,
          `${part} is ${percent}% of what number?`,
          String(whole),
        );
      }
      const start = rng.pick([50, 80, 100, 200, 40]);
      const change = (percent / 100) * start;
      if (rng.bool()) {
        return makeQuestion(
          topic,
          difficulty,
          `Increase ${start} by ${percent}%. What is the new value?`,
          String(start + change),
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `Decrease ${start} by ${percent}%. What is the new value?`,
        String(start - change),
      );
    }
    case "p6-ratio": {
      const a = rng.int(1, 6);
      const b = rng.int(1, 6);
      const variant = rng.int(0, 2);
      if (variant === 0) {
        const factor = rng.int(2, 5);
        const left = a * factor;
        const right = b * factor;
        const simple = gcd(left, right);
        return makeQuestion(
          topic,
          difficulty,
          `Write ${left}:${right} in simplest form.`,
          `${left / simple}:${right / simple}`,
        );
      }
      if (variant === 1) {
        const factor = rng.int(2, 6);
        return makeQuestion(
          topic,
          difficulty,
          `${a}:${b} = ${a * factor}:?`,
          String(b * factor),
        );
      }
      const total = (a + b) * rng.int(2, 6);
      const shareA = (total / (a + b)) * a;
      return makeQuestion(
        topic,
        difficulty,
        `Share ${total} in the ratio ${a}:${b}. How much is the first share?`,
        String(shareA),
      );
    }
    case "p6-algebra": {
      const x = rng.int(2, 12);
      const a = rng.int(2, 9);
      const b = rng.int(1, 15);
      const variant = rng.int(0, 2);
      if (variant === 0) {
        return makeQuestion(
          topic,
          difficulty,
          `If a = ${x}, what is ${a}a + ${b}?`,
          String(a * x + b),
        );
      }
      if (variant === 1) {
        return makeQuestion(
          topic,
          difficulty,
          `Solve: a + ${b} = ${x + b}`,
          String(x),
        );
      }
      return makeQuestion(
        topic,
        difficulty,
        `Solve: ${a}a = ${a * x}`,
        String(x),
      );
    }
    case "p6-average": {
      const count = rng.int(3, 5);
      const avg = rng.int(4, 20);
      const values = Array.from({ length: count }, () => avg);
      for (let i = 0; i < count; i += 1) {
        const delta = rng.int(-3, 3);
        values[i] = Math.max(1, avg + delta);
      }
      const drift = avg * count - values.reduce((sum, n) => sum + n, 0);
      values[0] = Math.max(1, values[0]! + drift);
      const actualAvg = values.reduce((sum, n) => sum + n, 0) / count;
      return makeQuestion(
        topic,
        difficulty,
        `Find the average of ${values.join(", ")}.`,
        String(Number(actualAvg.toFixed(2))),
        { meta: { count } },
      );
    }
    default:
      throw new Error(`No generator for topic ${topic.id}`);
  }
}
