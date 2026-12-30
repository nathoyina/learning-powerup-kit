"use strict";
var LearningPowerUp = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    ask: () => ask,
    createSession: () => createSession,
    default: () => index_default,
    destroy: () => destroy,
    getLeaderboard: () => getLeaderboard,
    getScore: () => getScore,
    init: () => init,
    on: () => on,
    onCorrect: () => onCorrect,
    onStreak: () => onStreak,
    onWrong: () => onWrong,
    showPicker: () => showPicker
  });

  // ../engine/dist/syllabus.js
  var LEVELS = ["P1", "P2", "P3", "P4", "P5", "P6"];
  var LEVEL_LABELS = {
    P1: "Primary 1",
    P2: "Primary 2",
    P3: "Primary 3",
    P4: "Primary 4",
    P5: "Primary 5",
    P6: "Primary 6"
  };
  var TOPICS = [
    {
      id: "p1-add-within-20",
      name: "Addition within 20",
      shortName: "Add to 20",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 2.7 mental calculation within 20",
      description: "Add numbers so the total is at most 20.",
      answerKind: "integer"
    },
    {
      id: "p1-sub-within-20",
      name: "Subtraction within 20",
      shortName: "Take from 20",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 2.7 mental calculation within 20",
      description: "Subtract within 20. Answers stay zero or more.",
      answerKind: "integer"
    },
    {
      id: "p1-add-within-100",
      name: "Addition within 100",
      shortName: "Add to 100",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 2.5 adding and subtracting within 100",
      description: "Add within 100, including tens and ones.",
      answerKind: "integer"
    },
    {
      id: "p1-sub-within-100",
      name: "Subtraction within 100",
      shortName: "Take from 100",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 2.5 adding and subtracting within 100",
      description: "Subtract within 100. Answers stay zero or more.",
      answerKind: "integer"
    },
    {
      id: "p1-mul-within-40",
      name: "Multiplication within 40",
      shortName: "Times within 40",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 3.3 multiplying within 40",
      description: "Early multiplication as equal groups, products up to 40.",
      answerKind: "integer"
    },
    {
      id: "p1-div-within-20",
      name: "Division within 20",
      shortName: "Share within 20",
      level: "P1",
      strand: "Whole Numbers",
      syllabusRef: "P1 3.4 dividing within 20",
      description: "Share or group numbers up to 20 with no remainder.",
      answerKind: "integer"
    },
    {
      id: "p2-add-within-1000",
      name: "Addition within 1000",
      shortName: "Add to 1000",
      level: "P2",
      strand: "Whole Numbers",
      syllabusRef: "P2 2.1 addition algorithms up to 3 digits",
      description: "Add 2-digit and 3-digit numbers within 1000.",
      answerKind: "integer"
    },
    {
      id: "p2-sub-within-1000",
      name: "Subtraction within 1000",
      shortName: "Take from 1000",
      level: "P2",
      strand: "Whole Numbers",
      syllabusRef: "P2 2.1 subtraction algorithms up to 3 digits",
      description: "Subtract within 1000. Answers stay zero or more.",
      answerKind: "integer"
    },
    {
      id: "p2-mul-tables",
      name: "Multiplication tables 2, 3, 4, 5, 10",
      shortName: "Times tables",
      level: "P2",
      strand: "Whole Numbers",
      syllabusRef: "P2 3.1 multiplication tables of 2, 3, 4, 5 and 10",
      description: "Facts from the 2, 3, 4, 5 and 10 times tables.",
      answerKind: "integer"
    },
    {
      id: "p2-div-tables",
      name: "Division facts 2, 3, 4, 5, 10",
      shortName: "Division facts",
      level: "P2",
      strand: "Whole Numbers",
      syllabusRef: "P2 3.4 multiplying and dividing within the multiplication tables",
      description: "Division facts that match the 2, 3, 4, 5 and 10 tables.",
      answerKind: "integer"
    },
    {
      id: "p2-frac-add-like",
      name: "Add like fractions",
      shortName: "Add like fractions",
      level: "P2",
      strand: "Fractions",
      syllabusRef: "P2 Fractions 2.1 adding like fractions within one whole",
      description: "Add fractions with the same denominator, within one whole.",
      answerKind: "fraction"
    },
    {
      id: "p2-frac-sub-like",
      name: "Subtract like fractions",
      shortName: "Subtract like fractions",
      level: "P2",
      strand: "Fractions",
      syllabusRef: "P2 Fractions 2.1 subtracting like fractions within one whole",
      description: "Subtract fractions with the same denominator, within one whole.",
      answerKind: "fraction"
    },
    {
      id: "p3-add-within-10000",
      name: "Addition within 10 000",
      shortName: "Add to 10 000",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 2.1 addition algorithms up to 4 digits",
      description: "Add up to 4-digit numbers.",
      answerKind: "integer"
    },
    {
      id: "p3-sub-within-10000",
      name: "Subtraction within 10 000",
      shortName: "Take from 10 000",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 2.1 subtraction algorithms up to 4 digits",
      description: "Subtract up to 4-digit numbers. Answers stay zero or more.",
      answerKind: "integer"
    },
    {
      id: "p3-mul-tables",
      name: "Multiplication tables 6, 7, 8, 9",
      shortName: "Times 6 to 9",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 3.1 multiplication tables of 6, 7, 8 and 9",
      description: "Facts from the 6, 7, 8 and 9 times tables.",
      answerKind: "integer"
    },
    {
      id: "p3-div-remainder",
      name: "Division with remainder",
      shortName: "Divide with remainder",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 3.3 division with remainder",
      description: "Divide and write the quotient and remainder.",
      answerKind: "remainder"
    },
    {
      id: "p3-mul-3by1",
      name: "Multiply up to 3 digits by 1 digit",
      shortName: "3-digit times",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 3.4 multiplication algorithms up to 3 digits by 1 digit",
      description: "Multiply a 2-digit or 3-digit number by a 1-digit number.",
      answerKind: "integer"
    },
    {
      id: "p3-div-3by1",
      name: "Divide up to 3 digits by 1 digit",
      shortName: "3-digit divide",
      level: "P3",
      strand: "Whole Numbers",
      syllabusRef: "P3 3.4 division algorithms up to 3 digits by 1 digit",
      description: "Divide a 2-digit or 3-digit number by a 1-digit number, no remainder.",
      answerKind: "integer"
    },
    {
      id: "p3-frac-simplify",
      name: "Simplify fractions",
      shortName: "Simplify fractions",
      level: "P3",
      strand: "Fractions",
      syllabusRef: "P3 Fractions 1.2 expressing a fraction in its simplest form",
      description: "Write a fraction in its simplest form.",
      answerKind: "fraction"
    },
    {
      id: "p3-frac-add-related",
      name: "Add related fractions",
      shortName: "Add related fractions",
      level: "P3",
      strand: "Fractions",
      syllabusRef: "P3 Fractions 2.1 adding two related fractions",
      description: "Add two related fractions within one whole.",
      answerKind: "fraction"
    },
    {
      id: "p3-frac-sub-related",
      name: "Subtract related fractions",
      shortName: "Subtract related fractions",
      level: "P3",
      strand: "Fractions",
      syllabusRef: "P3 Fractions 2.1 subtracting two related fractions",
      description: "Subtract two related fractions within one whole.",
      answerKind: "fraction"
    },
    {
      id: "p4-four-ops",
      name: "Four operations with larger numbers",
      shortName: "Four operations",
      level: "P4",
      strand: "Whole Numbers",
      syllabusRef: "P4 3.1\u20133.2 multiplication and division algorithms",
      description: "Multiply and divide larger whole numbers.",
      answerKind: "integer"
    },
    {
      id: "p4-factors-multiples",
      name: "Factors and multiples",
      shortName: "Factors & multiples",
      level: "P4",
      strand: "Whole Numbers",
      syllabusRef: "P4 2.1\u20132.5 factors and multiples",
      description: "Decide factors and multiples of small whole numbers.",
      answerKind: "yesno"
    },
    {
      id: "p4-frac-add-unlike",
      name: "Add unlike fractions",
      shortName: "Add unlike fractions",
      level: "P4",
      strand: "Fractions",
      syllabusRef: "P4 Fractions 3.1 adding fractions with two different denominators",
      description: "Add fractions with denominators up to 12.",
      answerKind: "fraction"
    },
    {
      id: "p4-frac-sub-unlike",
      name: "Subtract unlike fractions",
      shortName: "Subtract unlike fractions",
      level: "P4",
      strand: "Fractions",
      syllabusRef: "P4 Fractions 3.1 subtracting fractions with two different denominators",
      description: "Subtract fractions with denominators up to 12.",
      answerKind: "fraction"
    },
    {
      id: "p4-frac-mixed",
      name: "Mixed numbers and improper fractions",
      shortName: "Mixed numbers",
      level: "P4",
      strand: "Fractions",
      syllabusRef: "P4 Fractions 1.1 mixed numbers and improper fractions",
      description: "Convert between mixed numbers and improper fractions.",
      answerKind: "fraction"
    },
    {
      id: "p4-decimal-add-sub",
      name: "Add and subtract decimals",
      shortName: "Decimal +/\u2212",
      level: "P4",
      strand: "Decimals",
      syllabusRef: "P4 Decimals 2.1 adding and subtracting decimals up to 2 decimal places",
      description: "Add and subtract decimals up to 2 decimal places.",
      answerKind: "decimal"
    },
    {
      id: "p4-decimal-mul-div",
      name: "Multiply and divide decimals by 1 digit",
      shortName: "Decimal \xD7/\xF7",
      level: "P4",
      strand: "Decimals",
      syllabusRef: "P4 Decimals 3.1 multiplying and dividing decimals by a 1-digit whole number",
      description: "Multiply or divide a decimal by a 1-digit whole number.",
      answerKind: "decimal"
    },
    {
      id: "p5-order-ops",
      name: "Order of operations",
      shortName: "Order of operations",
      level: "P5",
      strand: "Whole Numbers",
      syllabusRef: "P5 2.2\u20132.3 order of operations and brackets",
      description: "Use brackets and the order of operations.",
      answerKind: "integer"
    },
    {
      id: "p5-frac-mixed-add-sub",
      name: "Add and subtract mixed numbers",
      shortName: "Mixed +/\u2212",
      level: "P5",
      strand: "Fractions",
      syllabusRef: "P5 Fractions 2.1 adding and subtracting mixed numbers",
      description: "Add and subtract mixed numbers.",
      answerKind: "fraction"
    },
    {
      id: "p5-frac-mul",
      name: "Multiply fractions",
      shortName: "Multiply fractions",
      level: "P5",
      strand: "Fractions",
      syllabusRef: "P5 Fractions 2.2\u20132.5 multiplying fractions",
      description: "Multiply fractions and whole numbers.",
      answerKind: "fraction"
    },
    {
      id: "p5-decimal-powers",
      name: "Decimals \xD7/\xF7 10, 100, 1000",
      shortName: "Decimal place value",
      level: "P5",
      strand: "Decimals",
      syllabusRef: "P5 Decimals 1.1 multiplying and dividing decimals by 10, 100, 1000",
      description: "Multiply or divide decimals by 10, 100 or 1000.",
      answerKind: "decimal"
    },
    {
      id: "p5-percentage",
      name: "Percentage of a whole",
      shortName: "Percentages",
      level: "P5",
      strand: "Percentage",
      syllabusRef: "P5 Percentage 1.1\u20131.3 percentage of a whole",
      description: "Find a percentage of a whole, including friendly discounts.",
      answerKind: "decimal"
    },
    {
      id: "p5-rate",
      name: "Rate",
      shortName: "Rate",
      level: "P5",
      strand: "Rate",
      syllabusRef: "P5 Rate 1.1\u20131.2 rate, total amount, number of units",
      description: "Find rate, total amount or number of units.",
      answerKind: "decimal"
    },
    {
      id: "p6-frac-div",
      name: "Divide fractions",
      shortName: "Divide fractions",
      level: "P6",
      strand: "Fractions",
      syllabusRef: "P6 Fractions 1.1\u20131.2 dividing fractions",
      description: "Divide a fraction by a whole number or a proper fraction.",
      answerKind: "fraction"
    },
    {
      id: "p6-percentage",
      name: "Find the whole and percentage change",
      shortName: "Percentage change",
      level: "P6",
      strand: "Percentage",
      syllabusRef: "P6 Percentage 1.1\u20131.2 whole given a part; increase/decrease",
      description: "Find the whole, or a percentage increase or decrease.",
      answerKind: "decimal"
    },
    {
      id: "p6-ratio",
      name: "Ratio",
      shortName: "Ratio",
      level: "P6",
      strand: "Ratio",
      syllabusRef: "P6 Ratio 1.1\u20131.6 equivalent ratios and dividing a quantity",
      description: "Simplify ratios and find missing terms.",
      answerKind: "ratio"
    },
    {
      id: "p6-algebra",
      name: "Simple algebra",
      shortName: "Algebra",
      level: "P6",
      strand: "Algebra",
      syllabusRef: "P6 Algebra 1.4\u20131.5 evaluate expressions and simple equations",
      description: "Evaluate expressions and solve simple equations.",
      answerKind: "integer"
    },
    {
      id: "p6-average",
      name: "Average",
      shortName: "Average",
      level: "P6",
      strand: "Statistics",
      syllabusRef: "P6 Data Analysis 1.1\u20131.2 average, total and number of data",
      description: "Find the average of a small set of numbers.",
      answerKind: "decimal"
    }
  ];
  var TOPIC_BY_ID = new Map(TOPICS.map((topic) => [topic.id, topic]));
  function getTopic(id) {
    return TOPIC_BY_ID.get(id);
  }
  function topicsForLevel(level) {
    return TOPICS.filter((topic) => topic.level === level);
  }
  function resolveTopics(options) {
    if (options.topicId) {
      const topic = getTopic(options.topicId);
      if (!topic) {
        throw new Error(`Unknown topic: ${options.topicId}`);
      }
      return [topic];
    }
    if (options.topics && options.topics.length > 0) {
      return options.topics.map((id) => {
        const topic = getTopic(id);
        if (!topic) {
          throw new Error(`Unknown topic: ${id}`);
        }
        return topic;
      });
    }
    if (options.level) {
      return topicsForLevel(options.level);
    }
    return topicsForLevel("P1");
  }

  // ../engine/dist/fractions.js
  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }
  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }
  function simplify(frac) {
    if (frac.d === 0) {
      throw new Error("Denominator cannot be 0");
    }
    const sign = frac.d < 0 ? -1 : 1;
    const n = frac.n * sign;
    const d = Math.abs(frac.d);
    const g = gcd(n, d);
    return { n: n / g, d: d / g };
  }
  function formatFraction(frac, mixed = false) {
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
  function addFrac(a, b) {
    return simplify({ n: a.n * b.d + b.n * a.d, d: a.d * b.d });
  }
  function subFrac(a, b) {
    return simplify({ n: a.n * b.d - b.n * a.d, d: a.d * b.d });
  }
  function mulFrac(a, b) {
    return simplify({ n: a.n * b.n, d: a.d * b.d });
  }
  function parseFraction(raw) {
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
  function fractionsEqual(a, b) {
    const sa = simplify(a);
    const sb = simplify(b);
    return sa.n === sb.n && sa.d === sb.d;
  }

  // ../engine/dist/generators.js
  var questionSeq = 0;
  function qid() {
    questionSeq += 1;
    return `q_${Date.now().toString(36)}_${questionSeq}`;
  }
  function makeQuestion(topic, difficulty, prompt, answer, extra) {
    return {
      id: qid(),
      topicId: topic.id,
      level: topic.level,
      prompt,
      answer,
      answerKind: topic.answerKind,
      difficulty,
      ...extra
    };
  }
  function scale(difficulty, easy, hard) {
    return Math.round(easy + (hard - easy) * (difficulty - 1) / 4);
  }
  function addPair(rng, maxSum, difficulty) {
    const cap = Math.max(2, scale(difficulty, Math.min(10, maxSum), maxSum));
    const a = rng.int(0, cap);
    const b = rng.int(0, Math.max(0, cap - a));
    return [a, b, a + b];
  }
  function subPair(rng, maxMinuend, difficulty) {
    const cap = Math.max(2, scale(difficulty, Math.min(10, maxMinuend), maxMinuend));
    const a = rng.int(1, cap);
    const b = rng.int(0, a);
    return [a, b, a - b];
  }
  function relatedDenominators(rng) {
    const small = rng.pick([2, 3, 4, 5, 6]);
    const factor = rng.pick([2, 3]);
    const large = small * factor;
    if (large > 12) {
      return [small, small * 2];
    }
    return rng.bool() ? [small, large] : [large, small];
  }
  function unlikeDenominators(rng) {
    for (let i = 0; i < 20; i += 1) {
      const a = rng.int(2, 12);
      const b = rng.int(2, 12);
      if (a !== b && lcm(a, b) <= 24) {
        return [a, b];
      }
    }
    return [3, 4];
  }
  function properFrac(rng, d, allowZero = false) {
    const n = rng.int(allowZero ? 0 : 1, d - 1);
    return { n, d };
  }
  function formatDecimal(value, places = 2) {
    const rounded = Number(value.toFixed(places));
    return String(rounded);
  }
  function generateForTopic(topic, difficulty, rng) {
    switch (topic.id) {
      case "p1-add-within-20": {
        const [a, b, sum] = addPair(rng, 20, difficulty);
        return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(sum), {
          meta: { a, b }
        });
      }
      case "p1-sub-within-20": {
        const [a, b, diff] = subPair(rng, 20, difficulty);
        return makeQuestion(topic, difficulty, `${a} \u2212 ${b} = ?`, String(diff), {
          meta: { a, b }
        });
      }
      case "p1-add-within-100": {
        const [a, b, sum] = addPair(rng, 100, difficulty);
        return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(sum), {
          meta: { a, b }
        });
      }
      case "p1-sub-within-100": {
        const [a, b, diff] = subPair(rng, 100, difficulty);
        return makeQuestion(topic, difficulty, `${a} \u2212 ${b} = ?`, String(diff), {
          meta: { a, b }
        });
      }
      case "p1-mul-within-40": {
        const a = rng.int(1, scale(difficulty, 4, 8));
        const maxB = Math.max(1, Math.floor(40 / a));
        const b = rng.int(1, Math.min(maxB, scale(difficulty, 4, 10)));
        return makeQuestion(topic, difficulty, `${a} \xD7 ${b} = ?`, String(a * b), {
          meta: { a, b }
        });
      }
      case "p1-div-within-20": {
        const divisor = rng.int(1, scale(difficulty, 4, 5));
        const quotient = rng.int(1, Math.max(1, Math.floor(20 / divisor)));
        const dividend = divisor * quotient;
        return makeQuestion(topic, difficulty, `${dividend} \xF7 ${divisor} = ?`, String(quotient), {
          meta: { dividend, divisor }
        });
      }
      case "p2-add-within-1000": {
        const max = scale(difficulty, 200, 1e3);
        const a = rng.int(10, max - 10);
        const b = rng.int(10, Math.max(10, max - a));
        return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(a + b), {
          meta: { a, b }
        });
      }
      case "p2-sub-within-1000": {
        const max = scale(difficulty, 200, 1e3);
        const a = rng.int(20, max);
        const b = rng.int(10, a);
        return makeQuestion(topic, difficulty, `${a} \u2212 ${b} = ?`, String(a - b), {
          meta: { a, b }
        });
      }
      case "p2-mul-tables": {
        const table = rng.pick([2, 3, 4, 5, 10]);
        const n = rng.int(1, scale(difficulty, 6, 10));
        const swap = rng.bool();
        const left = swap ? n : table;
        const right = swap ? table : n;
        return makeQuestion(topic, difficulty, `${left} \xD7 ${right} = ?`, String(left * right), {
          meta: { table, n }
        });
      }
      case "p2-div-tables": {
        const table = rng.pick([2, 3, 4, 5, 10]);
        const n = rng.int(1, scale(difficulty, 6, 10));
        const product = table * n;
        const divideByTable = rng.bool();
        const divisor = divideByTable ? table : n;
        const quotient = divideByTable ? n : table;
        return makeQuestion(topic, difficulty, `${product} \xF7 ${divisor} = ?`, String(quotient), {
          meta: { product, divisor }
        });
      }
      case "p2-frac-add-like": {
        const d = rng.int(3, 12);
        const a = rng.int(1, d - 2);
        const b = rng.int(1, d - a);
        const sum = addFrac({ n: a, d }, { n: b, d });
        return makeQuestion(topic, difficulty, `${a}/${d} + ${b}/${d} = ?`, formatFraction(sum), { meta: { a, b, d }, hint: "Same bottom number: add the top numbers." });
      }
      case "p2-frac-sub-like": {
        const d = rng.int(3, 12);
        const a = rng.int(2, d);
        const b = rng.int(1, a);
        const diff = subFrac({ n: a, d }, { n: b, d });
        return makeQuestion(topic, difficulty, `${a}/${d} \u2212 ${b}/${d} = ?`, formatFraction(diff), { meta: { a, b, d } });
      }
      case "p3-add-within-10000": {
        const max = scale(difficulty, 2e3, 1e4);
        const a = rng.int(100, max - 100);
        const b = rng.int(50, Math.max(50, max - a));
        return makeQuestion(topic, difficulty, `${a} + ${b} = ?`, String(a + b), {
          meta: { a, b }
        });
      }
      case "p3-sub-within-10000": {
        const max = scale(difficulty, 2e3, 1e4);
        const a = rng.int(200, max);
        const b = rng.int(50, a);
        return makeQuestion(topic, difficulty, `${a} \u2212 ${b} = ?`, String(a - b), {
          meta: { a, b }
        });
      }
      case "p3-mul-tables": {
        const table = rng.pick([6, 7, 8, 9]);
        const n = rng.int(1, scale(difficulty, 6, 10));
        return makeQuestion(topic, difficulty, `${table} \xD7 ${n} = ?`, String(table * n), {
          meta: { table, n }
        });
      }
      case "p3-div-remainder": {
        const divisor = rng.int(3, scale(difficulty, 6, 9));
        const quotient = rng.int(2, scale(difficulty, 6, 12));
        const remainder = rng.int(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return makeQuestion(topic, difficulty, `${dividend} \xF7 ${divisor} = ?  (write like 5 r 2)`, `${quotient} r ${remainder}`, { meta: { dividend, divisor, quotient, remainder } });
      }
      case "p3-mul-3by1": {
        const digits = difficulty <= 2 ? 2 : 3;
        const a = rng.int(digits === 2 ? 12 : 102, digits === 2 ? 99 : 999);
        const b = rng.int(2, scale(difficulty, 5, 9));
        return makeQuestion(topic, difficulty, `${a} \xD7 ${b} = ?`, String(a * b), {
          meta: { a, b }
        });
      }
      case "p3-div-3by1": {
        const divisor = rng.int(2, 9);
        const quotient = rng.int(12, difficulty <= 2 ? 40 : 120);
        const dividend = divisor * quotient;
        return makeQuestion(topic, difficulty, `${dividend} \xF7 ${divisor} = ?`, String(quotient), {
          meta: { dividend, divisor }
        });
      }
      case "p3-frac-simplify": {
        const simple = properFrac(rng, rng.int(3, 8));
        const factor = rng.int(2, 4);
        const n = simple.n * factor;
        const d = simple.d * factor;
        const simplified = simplify({ n, d });
        return makeQuestion(topic, difficulty, `Write ${n}/${d} in simplest form.`, formatFraction(simplified), { meta: { n, d } });
      }
      case "p3-frac-add-related": {
        const [d1, d2] = relatedDenominators(rng);
        const f1 = { n: 1, d: d1 };
        const f2 = { n: 1, d: d2 };
        const sum = addFrac(f1, f2);
        return makeQuestion(topic, difficulty, `${f1.n}/${f1.d} + ${f2.n}/${f2.d} = ?`, formatFraction(sum), { meta: { d1, d2 } });
      }
      case "p3-frac-sub-related": {
        const [d1, d2] = relatedDenominators(rng);
        let left = properFrac(rng, Math.max(d1, d2));
        let right = properFrac(rng, Math.min(d1, d2));
        if (left.n / left.d < right.n / right.d) {
          [left, right] = [
            { n: right.n, d: right.d },
            { n: left.n, d: left.d }
          ];
        }
        const diff = subFrac(left, right);
        return makeQuestion(topic, difficulty, `${left.n}/${left.d} \u2212 ${right.n}/${right.d} = ?`, formatFraction(diff), { meta: { d1: left.d, d2: right.d } });
      }
      case "p4-four-ops": {
        const kind = rng.pick(["mul", "div"]);
        if (kind === "mul") {
          const a = rng.int(difficulty <= 2 ? 12 : 102, difficulty <= 3 ? 999 : 9999);
          const b = difficulty >= 4 ? rng.int(11, 25) : rng.int(3, 9);
          return makeQuestion(topic, difficulty, `${a} \xD7 ${b} = ?`, String(a * b), {
            meta: { a, b, kind }
          });
        }
        const divisor = rng.int(3, 9);
        const quotient = rng.int(20, difficulty >= 4 ? 800 : 200);
        const dividend = divisor * quotient;
        return makeQuestion(topic, difficulty, `${dividend} \xF7 ${divisor} = ?`, String(quotient), {
          meta: { dividend, divisor, kind }
        });
      }
      case "p4-factors-multiples": {
        const askFactor = rng.bool();
        const small = rng.int(2, 9);
        if (askFactor) {
          const yes2 = rng.bool();
          const n2 = yes2 ? small * rng.int(2, Math.floor(100 / small)) : small * rng.int(2, 10) + 1;
          const answer2 = n2 % small === 0 ? "yes" : "no";
          return makeQuestion(topic, difficulty, `Is ${small} a factor of ${n2}? (yes/no)`, answer2, { meta: { small, n: n2, askFactor: true } });
        }
        const yes = rng.bool();
        const n = yes ? small * rng.int(2, 12) : small * rng.int(2, 12) + rng.int(1, small - 1);
        const answer = n % small === 0 ? "yes" : "no";
        return makeQuestion(topic, difficulty, `Is ${n} a multiple of ${small}? (yes/no)`, answer, { meta: { small, n, askFactor: false } });
      }
      case "p4-frac-add-unlike": {
        const [d1, d2] = unlikeDenominators(rng);
        const f1 = properFrac(rng, d1);
        const f2 = properFrac(rng, d2);
        const sum = addFrac(f1, f2);
        return makeQuestion(topic, difficulty, `${f1.n}/${f1.d} + ${f2.n}/${f2.d} = ?`, formatFraction(sum), { meta: { d1, d2 } });
      }
      case "p4-frac-sub-unlike": {
        const [d1, d2] = unlikeDenominators(rng);
        let f1 = properFrac(rng, d1);
        let f2 = properFrac(rng, d2);
        if (f1.n / f1.d < f2.n / f2.d) {
          [f1, f2] = [f2, f1];
        }
        const diff = subFrac(f1, f2);
        return makeQuestion(topic, difficulty, `${f1.n}/${f1.d} \u2212 ${f2.n}/${f2.d} = ?`, formatFraction(diff), { meta: { d1: f1.d, d2: f2.d } });
      }
      case "p4-frac-mixed": {
        const d = rng.int(2, 9);
        const whole = rng.int(1, 5);
        const n = rng.int(1, d - 1);
        const improper = whole * d + n;
        if (rng.bool()) {
          return makeQuestion(topic, difficulty, `Write ${whole} ${n}/${d} as an improper fraction.`, `${improper}/${d}`, { meta: { whole, n, d, toImproper: true } });
        }
        return makeQuestion(topic, difficulty, `Write ${improper}/${d} as a mixed number.`, `${whole} ${n}/${d}`, { meta: { whole, n, d, toImproper: false } });
      }
      case "p4-decimal-add-sub": {
        const places = difficulty <= 2 ? 1 : 2;
        const denom = places === 1 ? 10 : 100;
        const aVal = Number((rng.int(11, scale(difficulty, 90, 500)) / denom).toFixed(places));
        const bVal = Number((rng.int(5, scale(difficulty, 40, 200)) / denom).toFixed(places));
        if (rng.bool()) {
          const sum = Number((aVal + bVal).toFixed(places));
          return makeQuestion(topic, difficulty, `${formatDecimal(aVal, places)} + ${formatDecimal(bVal, places)} = ?`, formatDecimal(sum, places), { meta: { aVal, bVal } });
        }
        const left = Math.max(aVal, bVal);
        const right = Math.min(aVal, bVal);
        const diff = Number((left - right).toFixed(places));
        return makeQuestion(topic, difficulty, `${formatDecimal(left, places)} \u2212 ${formatDecimal(right, places)} = ?`, formatDecimal(diff, places), { meta: { left, right } });
      }
      case "p4-decimal-mul-div": {
        const places = difficulty <= 2 ? 1 : 2;
        const whole = rng.int(2, 9);
        const decimal = Number((rng.int(11, scale(difficulty, 40, 90)) / (places === 1 ? 10 : 100)).toFixed(places));
        if (rng.bool()) {
          const product2 = Number((decimal * whole).toFixed(places));
          return makeQuestion(topic, difficulty, `${formatDecimal(decimal, places)} \xD7 ${whole} = ?`, formatDecimal(product2, places), { meta: { decimal, whole } });
        }
        const product = Number((decimal * whole).toFixed(places));
        return makeQuestion(topic, difficulty, `${formatDecimal(product, places)} \xF7 ${whole} = ?`, formatDecimal(decimal, places), { meta: { product, whole } });
      }
      case "p5-order-ops": {
        const a = rng.int(2, 9);
        const b = rng.int(2, 9);
        const c = rng.int(2, 9);
        const variant = rng.int(0, 2);
        if (variant === 0) {
          return makeQuestion(topic, difficulty, `${a} + ${b} \xD7 ${c} = ?`, String(a + b * c), {
            hint: "Multiply before you add."
          });
        }
        if (variant === 1) {
          return makeQuestion(topic, difficulty, `(${a} + ${b}) \xD7 ${c} = ?`, String((a + b) * c), {
            hint: "Do the brackets first."
          });
        }
        const product = b * c;
        return makeQuestion(topic, difficulty, `${a} \xD7 ${b} + ${c} = ?`, String(product + c));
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
          return makeQuestion(topic, difficulty, `${w1} ${n1}/${d} + ${w2} ${n2}/${d} = ?`, formatFraction(sum, true), { hint: "You may answer as a mixed number or an improper fraction." });
        }
        const bigger = left.n >= right.n ? left : right;
        const smaller = left.n >= right.n ? right : left;
        const bw = Math.floor(bigger.n / d);
        const bn = bigger.n % d;
        const sw = Math.floor(smaller.n / d);
        const sn = smaller.n % d;
        const diff = subFrac(bigger, smaller);
        return makeQuestion(topic, difficulty, `${bw} ${bn}/${d} \u2212 ${sw} ${sn}/${d} = ?`, formatFraction(diff, true));
      }
      case "p5-frac-mul": {
        if (rng.bool()) {
          const whole = rng.int(2, 8);
          const d = rng.int(2, 9);
          const n = rng.int(1, d - 1);
          const product2 = mulFrac({ n: whole, d: 1 }, { n, d });
          return makeQuestion(topic, difficulty, `${whole} \xD7 ${n}/${d} = ?`, formatFraction(product2, true));
        }
        const d1 = rng.int(2, 8);
        const d2 = rng.int(2, 8);
        const f1 = properFrac(rng, d1);
        const f2 = properFrac(rng, d2);
        const product = mulFrac(f1, f2);
        return makeQuestion(topic, difficulty, `${f1.n}/${f1.d} \xD7 ${f2.n}/${f2.d} = ?`, formatFraction(product));
      }
      case "p5-decimal-powers": {
        const places = rng.int(1, 3);
        const raw = rng.int(12, 987);
        const decimal = Number((raw / 10 ** places).toFixed(places));
        const power = rng.pick([10, 100, 1e3]);
        if (rng.bool()) {
          return makeQuestion(topic, difficulty, `${decimal} \xD7 ${power} = ?`, String(Number((decimal * power).toFixed(6))));
        }
        return makeQuestion(topic, difficulty, `${decimal} \xF7 ${power} = ?`, String(Number((decimal / power).toFixed(6))));
      }
      case "p5-percentage": {
        const percent = rng.pick([10, 20, 25, 50, 5, 15, 30]);
        const whole = rng.pick([20, 40, 50, 80, 100, 200, 10, 60]);
        const part = percent / 100 * whole;
        if (rng.bool()) {
          return makeQuestion(topic, difficulty, `What is ${percent}% of ${whole}?`, String(part));
        }
        return makeQuestion(topic, difficulty, `A $${whole} pizza is ${percent}% off. How many dollars do you save?`, String(part));
      }
      case "p5-rate": {
        const units = rng.int(2, 8);
        const rate = rng.int(3, 12);
        const total = units * rate;
        const variant = rng.int(0, 2);
        if (variant === 0) {
          return makeQuestion(topic, difficulty, `${units} notebooks cost $${total}. What is the cost of 1 notebook?`, String(rate));
        }
        if (variant === 1) {
          return makeQuestion(topic, difficulty, `A printer prints ${rate} pages each minute. How many pages in ${units} minutes?`, String(total));
        }
        return makeQuestion(topic, difficulty, `${total} km in ${units} hours. How many km per hour?`, String(rate));
      }
      case "p6-frac-div": {
        if (rng.bool()) {
          const d = rng.int(2, 8);
          const n = rng.int(1, d - 1);
          const whole = rng.int(2, 6);
          const result2 = simplify({ n, d: d * whole });
          return makeQuestion(topic, difficulty, `${n}/${d} \xF7 ${whole} = ?`, formatFraction(result2));
        }
        const d1 = rng.int(2, 6);
        const n1 = rng.int(1, d1);
        const d2 = rng.int(2, 6);
        const n2 = rng.int(1, d2 - 1);
        const result = simplify({ n: n1 * d2, d: d1 * n2 });
        return makeQuestion(topic, difficulty, `${n1}/${d1} \xF7 ${n2}/${d2} = ?`, formatFraction(result, true));
      }
      case "p6-percentage": {
        const percent = rng.pick([10, 20, 25, 50, 5]);
        if (rng.bool()) {
          const whole = rng.pick([40, 50, 80, 100, 200, 60]);
          const part = percent / 100 * whole;
          return makeQuestion(topic, difficulty, `${part} is ${percent}% of what number?`, String(whole));
        }
        const start = rng.pick([50, 80, 100, 200, 40]);
        const change = percent / 100 * start;
        if (rng.bool()) {
          return makeQuestion(topic, difficulty, `Increase ${start} by ${percent}%. What is the new value?`, String(start + change));
        }
        return makeQuestion(topic, difficulty, `Decrease ${start} by ${percent}%. What is the new value?`, String(start - change));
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
          return makeQuestion(topic, difficulty, `Write ${left}:${right} in simplest form.`, `${left / simple}:${right / simple}`);
        }
        if (variant === 1) {
          const factor = rng.int(2, 6);
          return makeQuestion(topic, difficulty, `${a}:${b} = ${a * factor}:?`, String(b * factor));
        }
        const total = (a + b) * rng.int(2, 6);
        const shareA = total / (a + b) * a;
        return makeQuestion(topic, difficulty, `Share ${total} in the ratio ${a}:${b}. How much is the first share?`, String(shareA));
      }
      case "p6-algebra": {
        const x = rng.int(2, 12);
        const a = rng.int(2, 9);
        const b = rng.int(1, 15);
        const variant = rng.int(0, 2);
        if (variant === 0) {
          return makeQuestion(topic, difficulty, `If a = ${x}, what is ${a}a + ${b}?`, String(a * x + b));
        }
        if (variant === 1) {
          return makeQuestion(topic, difficulty, `Solve: a + ${b} = ${x + b}`, String(x));
        }
        return makeQuestion(topic, difficulty, `Solve: ${a}a = ${a * x}`, String(x));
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
        values[0] = Math.max(1, values[0] + drift);
        const actualAvg = values.reduce((sum, n) => sum + n, 0) / count;
        return makeQuestion(topic, difficulty, `Find the average of ${values.join(", ")}.`, String(Number(actualAvg.toFixed(2))), { meta: { count } });
      }
      default:
        throw new Error(`No generator for topic ${topic.id}`);
    }
  }

  // ../engine/dist/rng.js
  var Rng = class {
    state;
    constructor(seed = Date.now() >>> 0) {
      this.state = seed >>> 0 || 1;
    }
    next() {
      this.state |= 0;
      this.state = this.state + 1831565813 | 0;
      let t = Math.imul(this.state ^ this.state >>> 15, 1 | this.state);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    int(min, max) {
      if (max < min) {
        throw new Error(`Rng.int: max ${max} < min ${min}`);
      }
      return min + Math.floor(this.next() * (max - min + 1));
    }
    pick(items) {
      if (items.length === 0) {
        throw new Error("Rng.pick: empty list");
      }
      return items[this.int(0, items.length - 1)];
    }
    bool(p = 0.5) {
      return this.next() < p;
    }
    shuffle(items) {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = this.int(0, i);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
  };
  function randomSeed() {
    return Math.random() * 4294967295 >>> 0;
  }

  // ../engine/dist/generate.js
  function generateQuestion(options = {}) {
    const topics = resolveTopics(options);
    const rng = new Rng(options.seed ?? randomSeed());
    const topic = options.topicId ? getTopic(options.topicId) : rng.pick(topics);
    if (!topic) {
      throw new Error("Could not resolve a topic");
    }
    const difficulty = options.difficulty ?? 2;
    return generateForTopic(topic, difficulty, rng);
  }

  // ../engine/dist/check.js
  function strip(raw) {
    return raw.trim().toLowerCase().replace(/,/g, "").replace(/\$/g, "").replace(/−/g, "-").replace(/×/g, "x").replace(/\s+/g, " ");
  }
  function parseNumber(raw) {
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
  function nearlyEqual(a, b) {
    return Math.abs(a - b) < 1e-6;
  }
  function parseRemainder(raw) {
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
  function parseRatio(raw) {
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
  function checkAnswer(question, raw) {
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
          expected
        };
      }
      case "fraction": {
        const got = parseFraction(raw);
        const want = parseFraction(expected);
        const correct = Boolean(got && want && fractionsEqual(got, want));
        return {
          correct,
          normalised: got ? `${got.n}/${got.d}` : normalisedInput,
          expected
        };
      }
      case "remainder": {
        const got = parseRemainder(raw);
        const want = parseRemainder(expected);
        const correct = Boolean(got && want && got.q === want.q && got.r === want.r);
        return {
          correct,
          normalised: got ? `${got.q} r ${got.r}` : normalisedInput,
          expected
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
        const correct = Boolean(got && want && got === want || numeric);
        return { correct, normalised: got ?? normalisedInput, expected };
      }
      case "yesno": {
        const yes = ["yes", "y", "true"];
        const no = ["no", "n", "false"];
        const got = yes.includes(normalisedInput) ? "yes" : no.includes(normalisedInput) ? "no" : normalisedInput;
        return { correct: got === expected, normalised: got, expected };
      }
      default:
        return { correct: false, normalised: normalisedInput, expected };
    }
  }

  // ../engine/dist/adaptive.js
  var WINDOW = 8;
  function createAdaptiveState(start = 2) {
    return { difficulty: start, recent: [], streak: 0 };
  }
  function recordAdaptive(state, correct) {
    const recent = [...state.recent, correct].slice(-WINDOW);
    const streak = correct ? state.streak + 1 : 0;
    const accuracy = recent.filter(Boolean).length / recent.length;
    let difficulty = state.difficulty;
    if (recent.length >= 3) {
      if (streak >= 3 && accuracy >= 0.75 && difficulty < 5) {
        difficulty = difficulty + 1;
      } else if (!correct && recent.slice(-2).every((item) => item === false) || accuracy <= 0.4) {
        if (difficulty > 1) {
          difficulty = difficulty - 1;
        }
      }
    }
    return { difficulty, recent, streak };
  }

  // ../engine/dist/scoring.js
  function createScoreState() {
    return {
      points: 0,
      streak: 0,
      bestStreak: 0,
      correctCount: 0,
      wrongCount: 0,
      lastPowerUp: null
    };
  }
  function multiplierForStreak(streak) {
    if (streak >= 8)
      return 4;
    if (streak >= 5)
      return 3;
    if (streak >= 3)
      return 2;
    return 1;
  }
  function powerUpForStreak(streak) {
    if (streak >= 8)
      return "mega-boost";
    if (streak >= 5)
      return "star-burst";
    if (streak >= 3)
      return "rocket";
    if (streak >= 2)
      return "shield";
    return "spark";
  }
  function speedBonusFor(elapsedMs, difficulty) {
    if (elapsedMs === void 0) {
      return 0;
    }
    const target = 4e3 + difficulty * 1500;
    if (elapsedMs <= target * 0.45)
      return 8;
    if (elapsedMs <= target * 0.75)
      return 5;
    if (elapsedMs <= target)
      return 2;
    return 0;
  }
  function applyAnswer(state, correct, difficulty, elapsedMs) {
    if (!correct) {
      const next2 = {
        ...state,
        streak: 0,
        wrongCount: state.wrongCount + 1,
        lastPowerUp: null
      };
      return {
        state: next2,
        outcome: {
          correct: false,
          bonus: 0,
          powerUp: null,
          points: 0,
          streak: 0,
          multiplier: 1,
          speedBonus: 0,
          expected: ""
        }
      };
    }
    const streak = state.streak + 1;
    const multiplier = multiplierForStreak(streak);
    const speedBonus = speedBonusFor(elapsedMs, difficulty);
    const base = 10 + difficulty * 2;
    const points = base * multiplier + speedBonus;
    const powerUp = powerUpForStreak(streak);
    const next = {
      points: state.points + points,
      streak,
      bestStreak: Math.max(state.bestStreak, streak),
      correctCount: state.correctCount + 1,
      wrongCount: state.wrongCount,
      lastPowerUp: powerUp
    };
    return {
      state: next,
      outcome: {
        correct: true,
        bonus: points,
        powerUp,
        points,
        streak,
        multiplier,
        speedBonus,
        expected: ""
      }
    };
  }

  // ../engine/dist/session.js
  var PracticeSession = class {
    level;
    topicIds;
    seed;
    adaptive = /* @__PURE__ */ new Map();
    score = createScoreState();
    current = null;
    askedAt = 0;
    constructor(options = {}) {
      this.level = options.level ?? "P1";
      this.topicIds = resolveTopics({
        level: this.level,
        topics: options.topics
      }).map((topic) => topic.id);
      this.seed = options.seed ?? Date.now();
    }
    getScore() {
      return { ...this.score };
    }
    getCurrent() {
      return this.current;
    }
    nextQuestion(topicId) {
      const chosen = topicId ?? this.topicIds[Math.abs(this.seed) % this.topicIds.length];
      this.seed = this.seed * 1664525 + 1013904223 >>> 0;
      const state = this.adaptive.get(chosen) ?? createAdaptiveState();
      this.adaptive.set(chosen, state);
      const options = {
        topicId: chosen,
        difficulty: state.difficulty,
        seed: this.seed
      };
      this.current = generateQuestion(options);
      this.askedAt = Date.now();
      return this.current;
    }
    submit(raw, options = {}) {
      if (!this.current) {
        throw new Error("No question is active");
      }
      const question = this.current;
      const checked = checkAnswer(question, raw);
      const elapsed = options.elapsedMs ?? Date.now() - this.askedAt;
      const adaptive = this.adaptive.get(question.topicId) ?? createAdaptiveState();
      this.adaptive.set(question.topicId, recordAdaptive(adaptive, checked.correct));
      const scored = applyAnswer(this.score, checked.correct, question.difficulty, elapsed);
      this.score = scored.state;
      this.current = null;
      return { ...scored.outcome, expected: question.answer };
    }
  };

  // src/strings.ts
  var DEFAULT_STRINGS = {
    badge: "Math Power-up",
    pickerTitle: "Pick your level!",
    pickerSubtitle: "Choose a Primary level, then the topics you want to practise.",
    play: "Let's play!",
    questionTitle: "Power-up question!",
    answerLabel: "Your answer",
    go: "GO",
    soundOn: "\u{1F50A}",
    soundOff: "\u{1F507}",
    correct: "Yes! Power-up unlocked!",
    wrong: "Almost! Answer: {answer}",
    tryAgain: "Try again!",
    hintPrefix: "Hint:",
    keepGoing: "Keep going \u2014 the next star is yours!",
    hintDefault: "Type your answer, then tap GO!",
    hintFraction: "Fractions like 1/2 or 1 1/2 are both okay.",
    hintRemainder: "Example: 5 r 2",
    hintYesNo: "Tap yes or no.",
    hintRatio: "You can type 2:3 or a number."
  };
  var DEFAULT_POWER_UPS = {
    spark: { name: "Spark!", icon: "\u2728" },
    shield: { name: "Shield!", icon: "\u{1F6E1}\uFE0F" },
    rocket: { name: "Rocket boost!", icon: "\u{1F680}" },
    "star-burst": { name: "Star burst!", icon: "\u{1F31F}" },
    "mega-boost": { name: "MEGA BOOST!", icon: "\u{1F4A5}" }
  };
  function mergeStrings(overrides) {
    return { ...DEFAULT_STRINGS, ...overrides };
  }
  function mergePowerUps(overrides) {
    return {
      spark: { ...DEFAULT_POWER_UPS.spark, ...overrides?.spark },
      shield: { ...DEFAULT_POWER_UPS.shield, ...overrides?.shield },
      rocket: { ...DEFAULT_POWER_UPS.rocket, ...overrides?.rocket },
      "star-burst": { ...DEFAULT_POWER_UPS["star-burst"], ...overrides?.["star-burst"] },
      "mega-boost": { ...DEFAULT_POWER_UPS["mega-boost"], ...overrides?.["mega-boost"] }
    };
  }
  function fillTemplate(template, values) {
    return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
  }

  // src/config.ts
  function resolveConfig(options = {}, previous) {
    const timer = options.timer;
    const timerEnabled = timer === void 0 ? previous?.timerEnabled ?? true : timer !== false;
    const timerMs = typeof timer === "object" && timer.durationMs ? timer.durationMs : previous?.timerMs ?? 12e3;
    return {
      theme: options.theme ?? previous?.theme ?? "candy",
      tokens: { ...previous?.tokens, ...options.tokens },
      fontFamily: options.fontFamily ?? options.tokens?.fontFamily ?? previous?.fontFamily,
      stylesheetUrl: options.stylesheetUrl ?? previous?.stylesheetUrl,
      strings: mergeStrings({ ...previous?.strings, ...options.strings }),
      powerUps: mergePowerUps({ ...previous?.powerUps, ...options.powerUps }),
      showPowerUpFeedback: options.showPowerUpFeedback ?? previous?.showPowerUpFeedback ?? true,
      formatFeedback: options.formatFeedback ?? previous?.formatFeedback,
      hideFeedback: options.hideFeedback ?? previous?.hideFeedback ?? false,
      feedbackMs: options.feedbackMs ?? previous?.feedbackMs ?? 1200,
      confetti: options.confetti ?? previous?.confetti ?? true,
      animations: options.animations ?? previous?.animations ?? true,
      timerEnabled,
      timerMs,
      keypad: options.keypad ?? previous?.keypad ?? "auto",
      attempts: Math.max(1, options.attempts ?? previous?.attempts ?? 1),
      hints: options.hints ?? previous?.hints ?? true,
      sound: options.sound ?? previous?.sound ?? true
    };
  }

  // src/choices.ts
  function buildChoices(answer, answerKind) {
    if (answerKind === "yesno") {
      return ["yes", "no"];
    }
    if (answerKind !== "integer" && answerKind !== "percent") {
      return null;
    }
    const value = Number(answer);
    if (!Number.isFinite(value)) {
      return null;
    }
    const candidates = [value, value + 1, value - 1, value + 2, value + 10, Math.max(0, value - 2)];
    const unique = [];
    for (const candidate of candidates) {
      if (!unique.includes(candidate)) unique.push(candidate);
      if (unique.length === 4) break;
    }
    return unique.map(String).sort((a, b) => Number(a) - Number(b));
  }

  // src/leaderboard.ts
  var KEY = "learning-powerup-leaderboard-v1";
  function readLeaderboard() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  function writeScore(entry) {
    const next = [...readLeaderboard(), entry].sort((a, b) => b.points - a.points || b.bestStreak - a.bestStreak).slice(0, 10);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(KEY, JSON.stringify(next));
    }
    return next;
  }

  // src/headless.ts
  function toPublic(question) {
    return {
      id: question.id,
      topicId: question.topicId,
      level: question.level,
      prompt: question.prompt,
      answerKind: question.answerKind,
      hint: question.hint,
      choices: buildChoices(question.answer, question.answerKind) ?? void 0
    };
  }
  function createSession(options = {}) {
    const session2 = new PracticeSession({
      level: options.level,
      topics: options.topics,
      seed: options.seed
    });
    const playerName2 = options.playerName ?? "Player";
    let attemptsUsed = 0;
    let current = null;
    return {
      nextQuestion(topicId) {
        current = session2.nextQuestion(topicId);
        attemptsUsed = 0;
        return toPublic(current);
      },
      submit(answer, submitOptions) {
        if (!current) {
          throw new Error("No question is active");
        }
        attemptsUsed += 1;
        const checked = checkAnswer(current, answer);
        const outcome = session2.submit(answer, { elapsedMs: submitOptions?.elapsedMs });
        current = null;
        writeScore({
          name: playerName2,
          points: session2.getScore().points,
          bestStreak: session2.getScore().bestStreak,
          at: Date.now()
        });
        return {
          correct: outcome.correct,
          bonus: outcome.bonus,
          powerUp: outcome.powerUp,
          points: outcome.points,
          streak: outcome.streak,
          expected: checked.expected,
          attemptsUsed
        };
      },
      getScore() {
        const score = session2.getScore();
        return {
          points: score.points,
          streak: score.streak,
          bestStreak: score.bestStreak
        };
      },
      getCurrent() {
        return current ? toPublic(current) : null;
      }
    };
  }

  // src/styles.ts
  var OVERLAY_CSS = `
:host {
  all: initial;
  --lpk-font: "Trebuchet MS", "Segoe UI", sans-serif;
  --lpk-text: #1b1140;
  --lpk-card-bg: linear-gradient(180deg, #fff7d6 0%, #ffe3f3 48%, #d9f4ff 100%);
  --lpk-overlay: rgba(18, 10, 48, 0.62);
  --lpk-accent: #5b4dff;
  --lpk-badge-bg: #ff4f9a;
  --lpk-badge-text: #ffffff;
  --lpk-button-bg: #ffffff;
  --lpk-button-text: #1b1140;
  --lpk-go-bg: #3ee08f;
  --lpk-go-text: #ffffff;
  --lpk-radius: 28px;
  --lpk-prompt-size: clamp(32px, 7vw, 48px);
  --lpk-shadow: 0 18px 0 #ff7ab8, 0 28px 50px rgba(0,0,0,.28);
  font-family: var(--lpk-font);
}
:host([data-theme="space"]) {
  --lpk-text: #ffffff;
  --lpk-card-bg: linear-gradient(180deg, #1b1464 0%, #3b2bb5 55%, #6d4dff 100%);
  --lpk-badge-bg: #ffd84d;
  --lpk-badge-text: #1b1140;
  --lpk-shadow: 0 18px 0 #24186e, 0 28px 50px rgba(0,0,0,.4);
}
:host([data-theme="jungle"]) {
  --lpk-card-bg: linear-gradient(180deg, #e9ffd6 0%, #b8f27a 50%, #7ad37a 100%);
  --lpk-shadow: 0 18px 0 #2f8a3a, 0 28px 50px rgba(0,0,0,.28);
}
.lpk-root {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: none;
  align-items: center;
  justify-content: center;
  background: var(--lpk-overlay);
  backdrop-filter: blur(4px);
}
.lpk-root.open { display: flex; }
.lpk-card {
  width: min(560px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  overflow: auto;
  border-radius: var(--lpk-radius);
  padding: 22px 22px 18px;
  color: var(--lpk-text);
  background: var(--lpk-card-bg);
  box-shadow: var(--lpk-shadow);
  border: 5px solid #fff;
  position: relative;
  animation: pop .28s ease-out;
}
:host(.no-anim) .lpk-card { animation: none; }
@keyframes pop {
  from { transform: scale(.86) translateY(16px); opacity: 0; }
  to { transform: scale(1) translateY(0); opacity: 1; }
}
.lpk-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.lpk-badge {
  background: var(--lpk-badge-bg);
  color: var(--lpk-badge-text);
  font-weight: 800;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 14px;
}
.lpk-iconbtn {
  border: 0;
  border-radius: 14px;
  min-width: 44px;
  min-height: 44px;
  font-size: 20px;
  cursor: pointer;
  background: var(--lpk-button-bg);
  color: var(--lpk-button-text);
  box-shadow: 0 4px 0 #d7c4ff;
}
.lpk-title {
  font-size: clamp(26px, 5vw, 36px);
  font-weight: 900;
  margin: 4px 0 8px;
  line-height: 1.15;
}
.lpk-sub { font-size: 16px; margin: 0 0 14px; opacity: .9; }
.lpk-levels, .lpk-topics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.lpk-topics { grid-template-columns: 1fr 1fr; }
.lpk-choice {
  border: 0;
  border-radius: calc(var(--lpk-radius) * 0.64);
  min-height: 64px;
  padding: 10px;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  color: var(--lpk-button-text);
  background: var(--lpk-button-bg);
  box-shadow: 0 5px 0 #ffb3d4;
}
.lpk-choice:hover, .lpk-choice:focus-visible { transform: translateY(-1px); outline: 3px solid var(--lpk-accent); }
.lpk-choice.active { background: #ffe14a; box-shadow: 0 5px 0 #e0b400; }
.lpk-prompt {
  font-size: var(--lpk-prompt-size);
  font-weight: 900;
  text-align: center;
  margin: 8px 0 12px;
  letter-spacing: .5px;
}
.lpk-answer {
  width: 100%;
  box-sizing: border-box;
  font-size: 32px;
  font-weight: 800;
  text-align: center;
  border: 4px solid var(--lpk-accent);
  border-radius: calc(var(--lpk-radius) * 0.64);
  padding: 10px;
  margin-bottom: 12px;
  background: #fff;
  color: #1b1140;
}
.lpk-keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.lpk-keys.compact { grid-template-columns: repeat(3, 1fr); }
.lpk-keys.choices { grid-template-columns: 1fr 1fr; }
.lpk-key:disabled { visibility: hidden; }
.lpk-key {
  min-height: 52px;
  border: 0;
  border-radius: 16px;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
  background: var(--lpk-button-bg);
  color: var(--lpk-button-text);
  box-shadow: 0 4px 0 #c9b8ff;
}
.lpk-key.go { background: var(--lpk-go-bg); box-shadow: 0 4px 0 #1ea864; }
.lpk-key.warn { background: #ffd36a; box-shadow: 0 4px 0 #d7a21a; }
.lpk-hint { text-align: center; min-height: 22px; font-weight: 700; }
.lpk-timer {
  height: 10px;
  background: rgba(255,255,255,.55);
  border-radius: 999px;
  overflow: hidden;
  margin: 8px 0 12px;
}
.lpk-timer > span {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #3ee08f, #ffe14a, #ff4f9a);
  transform-origin: left center;
}
.lpk-result {
  text-align: center;
  font-size: 28px;
  font-weight: 900;
  margin: 8px 0;
}
.lpk-power {
  text-align: center;
  font-size: 20px;
  font-weight: 800;
  color: #8a1048;
}
:host([data-theme="space"]) .lpk-power { color: #ffe14a; }
.lpk-actions { display: flex; gap: 10px; margin-top: 14px; }
.lpk-go {
  flex: 1;
  min-height: 54px;
  border: 0;
  border-radius: calc(var(--lpk-radius) * 0.64);
  font-size: 20px;
  font-weight: 900;
  cursor: pointer;
  background: var(--lpk-accent);
  color: var(--lpk-go-text);
  box-shadow: 0 5px 0 #3428b8;
}
.lpk-confetti {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.lpk-confetti i {
  position: absolute;
  top: -12px;
  width: 10px;
  height: 14px;
  border-radius: 2px;
  animation: fall 1.1s linear forwards;
}
@keyframes fall {
  to { transform: translateY(420px) rotate(240deg); opacity: .2; }
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
`;
  var TOKEN_VARS = {
    fontFamily: "--lpk-font",
    text: "--lpk-text",
    cardBackground: "--lpk-card-bg",
    overlay: "--lpk-overlay",
    accent: "--lpk-accent",
    badgeBackground: "--lpk-badge-bg",
    badgeText: "--lpk-badge-text",
    buttonBackground: "--lpk-button-bg",
    buttonText: "--lpk-button-text",
    goBackground: "--lpk-go-bg",
    goText: "--lpk-go-text",
    radius: "--lpk-radius",
    promptSize: "--lpk-prompt-size"
  };

  // src/sounds.ts
  var enabled = true;
  var ctx = null;
  function audio() {
    if (!enabled) return null;
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    ctx ??= new Ctor();
    return ctx;
  }
  function beep(freq, duration, type, gainValue = 0.05) {
    const ac = audio();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = gainValue;
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(1e-4, ac.currentTime + duration);
    osc.stop(ac.currentTime + duration);
  }
  function setSoundEnabled(value) {
    enabled = value;
  }
  function isSoundEnabled() {
    return enabled;
  }
  function playCorrect() {
    beep(523, 0.12, "triangle");
    setTimeout(() => beep(659, 0.12, "triangle"), 90);
    setTimeout(() => beep(784, 0.18, "triangle"), 180);
  }
  function playWrong() {
    beep(220, 0.18, "sine", 0.04);
  }
  function playStreak() {
    beep(880, 0.1, "square", 0.03);
    setTimeout(() => beep(1174, 0.16, "square", 0.03), 80);
  }
  function playTap() {
    beep(440, 0.05, "triangle", 0.03);
  }

  // src/overlay.ts
  var Overlay = class {
    host;
    root;
    mode = "hidden";
    config;
    selectedLevel = "P1";
    selectedTopics = /* @__PURE__ */ new Set();
    answer = "";
    question = null;
    askedAt = 0;
    timerId = 0;
    resolveAsk = null;
    resolvePicker = null;
    stylesheetLink = null;
    constructor(config2) {
      this.config = config2;
      this.host = document.createElement("div");
      this.host.id = "learning-powerup-overlay";
      this.host.setAttribute("part", "host");
      this.root = this.host.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = OVERLAY_CSS;
      this.root.append(style);
      const wrap = document.createElement("div");
      wrap.className = "lpk-root";
      wrap.setAttribute("part", "overlay");
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      wrap.innerHTML = `<div class="lpk-card" part="card"></div>`;
      this.root.append(wrap);
      document.body.append(this.host);
      this.root.addEventListener("keydown", (event) => this.onKey(event));
      this.applyConfig(config2);
    }
    applyConfig(config2) {
      this.config = config2;
      this.host.dataset.theme = config2.theme;
      this.host.classList.toggle("no-anim", !config2.animations);
      this.applyTokens(config2.tokens, config2.fontFamily);
      this.applyStylesheet(config2.stylesheetUrl);
    }
    destroy() {
      this.host.remove();
    }
    async pick(level, topics) {
      this.selectedLevel = level;
      this.selectedTopics = new Set(topics && topics.length > 0 ? topics : topicsForLevel(level).map((t) => t.id));
      this.mode = "picker";
      this.renderPicker();
      this.open();
      return new Promise((resolve) => {
        this.resolvePicker = resolve;
      });
    }
    async present(question, options) {
      this.question = question;
      this.answer = "";
      this.askedAt = Date.now();
      this.mode = "question";
      this.renderQuestion(options?.showHint ?? false);
      this.open();
      this.startTimer();
      queueMicrotask(() => this.input()?.focus());
      return new Promise((resolve) => {
        this.resolveAsk = resolve;
      });
    }
    showRetry(hint) {
      this.mode = "retry";
      const card = this.card();
      this.root.querySelector(".lpk-keys")?.remove();
      this.root.querySelector(".lpk-timer")?.remove();
      const result = document.createElement("div");
      result.className = "lpk-result";
      result.setAttribute("part", "feedback");
      result.textContent = this.config.strings.tryAgain;
      card.append(result);
      if (hint) {
        const hintEl = document.createElement("div");
        hintEl.className = "lpk-hint";
        hintEl.setAttribute("part", "hint");
        hintEl.textContent = `${this.config.strings.hintPrefix} ${hint}`;
        card.append(hintEl);
      }
      return new Promise((resolve) => {
        window.setTimeout(resolve, Math.min(900, this.config.feedbackMs));
      });
    }
    showFeedback(options) {
      if (this.config.hideFeedback) {
        this.close();
        return Promise.resolve();
      }
      const card = this.card();
      this.root.querySelector(".lpk-keys")?.remove();
      this.root.querySelector(".lpk-timer")?.remove();
      this.root.querySelector(".lpk-hint")?.remove();
      const custom = this.config.formatFeedback?.(options);
      const result = document.createElement("div");
      result.className = "lpk-result";
      result.setAttribute("part", "feedback");
      if (custom === null) {
        result.textContent = "";
      } else if (typeof custom === "string") {
        result.textContent = custom;
      } else {
        result.textContent = options.correct ? this.config.strings.correct : fillTemplate(this.config.strings.wrong, { answer: options.expected });
      }
      card.append(result);
      if (this.config.showPowerUpFeedback && custom !== null) {
        const power = document.createElement("div");
        power.className = "lpk-power";
        power.setAttribute("part", "power");
        if (options.correct) {
          const display = options.powerUp ? this.config.powerUps[options.powerUp] : this.config.powerUps.spark;
          const label = display.icon ? `${display.icon} ${display.name}` : display.name;
          power.textContent = `${label}  \xB7  +${options.points}  \xB7  streak ${options.streak}`;
        } else {
          power.textContent = this.config.strings.keepGoing;
        }
        card.append(power);
      }
      if (options.correct && options.streak >= 3 && this.config.confetti) {
        this.burst();
      }
      return new Promise((resolve) => {
        window.setTimeout(() => {
          this.close();
          resolve();
        }, options.correct ? this.config.feedbackMs : Math.max(this.config.feedbackMs, 1400));
      });
    }
    applyTokens(tokens, fontFamily) {
      for (const [key, cssVar] of Object.entries(TOKEN_VARS)) {
        const value = key === "fontFamily" ? fontFamily ?? tokens.fontFamily : tokens[key];
        if (value) {
          this.host.style.setProperty(cssVar, value);
        } else {
          this.host.style.removeProperty(cssVar);
        }
      }
    }
    applyStylesheet(url) {
      this.stylesheetLink?.remove();
      this.stylesheetLink = null;
      if (!url) return;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      this.root.prepend(link);
      this.stylesheetLink = link;
    }
    open() {
      this.wrap().classList.add("open");
    }
    close() {
      this.wrap().classList.remove("open");
      this.mode = "hidden";
      window.clearInterval(this.timerId);
    }
    wrap() {
      return this.root.querySelector(".lpk-root");
    }
    card() {
      return this.root.querySelector(".lpk-card");
    }
    input() {
      return this.root.querySelector(".lpk-answer");
    }
    renderChrome(title, subtitle) {
      const card = this.card();
      const strings = this.config.strings;
      card.innerHTML = `
      <div class="lpk-top" part="header">
        <div class="lpk-badge" part="badge">${escapeHtml(strings.badge)}</div>
        <button class="lpk-iconbtn sound" part="sound" type="button" aria-label="Toggle sound">${isSoundEnabled() ? strings.soundOn : strings.soundOff}</button>
      </div>
      <h2 class="lpk-title" part="title">${escapeHtml(title)}</h2>
      <p class="lpk-sub" part="subtitle">${escapeHtml(subtitle)}</p>
    `;
      card.querySelector(".sound")?.addEventListener("click", () => {
        setSoundEnabled(!isSoundEnabled());
        this.renderChromeRefresh();
      });
    }
    renderChromeRefresh() {
      if (this.mode === "picker") this.renderPicker();
      if (this.mode === "question" && this.question) this.renderQuestion(false);
    }
    renderPicker() {
      const strings = this.config.strings;
      this.renderChrome(strings.pickerTitle, strings.pickerSubtitle);
      const card = this.card();
      const levels = document.createElement("div");
      levels.className = "lpk-levels";
      levels.setAttribute("part", "levels");
      for (const level of LEVELS) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lpk-choice${level === this.selectedLevel ? " active" : ""}`;
        btn.setAttribute("part", "choice");
        btn.textContent = level;
        btn.title = LEVEL_LABELS[level];
        btn.addEventListener("click", () => {
          playTap();
          this.selectedLevel = level;
          this.selectedTopics = new Set(topicsForLevel(level).map((topic) => topic.id));
          this.renderPicker();
        });
        levels.append(btn);
      }
      const topics = document.createElement("div");
      topics.className = "lpk-topics";
      topics.setAttribute("part", "topics");
      topics.style.marginTop = "12px";
      for (const topic of topicsForLevel(this.selectedLevel)) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lpk-choice${this.selectedTopics.has(topic.id) ? " active" : ""}`;
        btn.setAttribute("part", "choice");
        btn.textContent = topic.shortName;
        btn.addEventListener("click", () => {
          playTap();
          if (this.selectedTopics.has(topic.id)) {
            if (this.selectedTopics.size > 1) this.selectedTopics.delete(topic.id);
          } else {
            this.selectedTopics.add(topic.id);
          }
          this.renderPicker();
        });
        topics.append(btn);
      }
      const actions = document.createElement("div");
      actions.className = "lpk-actions";
      const go = document.createElement("button");
      go.type = "button";
      go.className = "lpk-go";
      go.setAttribute("part", "play");
      go.textContent = strings.play;
      go.addEventListener("click", () => {
        playTap();
        const result = { level: this.selectedLevel, topics: [...this.selectedTopics] };
        this.close();
        this.resolvePicker?.(result);
        this.resolvePicker = null;
      });
      actions.append(go);
      card.append(levels, topics, actions);
    }
    renderQuestion(showHint) {
      if (!this.question) return;
      const strings = this.config.strings;
      const topicName = getTopic(this.question.topicId)?.name ?? "Math";
      this.renderChrome(strings.questionTitle, `${LEVEL_LABELS[this.question.level]} \xB7 ${topicName}`);
      const card = this.card();
      if (this.config.timerEnabled) {
        const timer = document.createElement("div");
        timer.className = "lpk-timer";
        timer.setAttribute("part", "timer");
        timer.innerHTML = "<span></span>";
        card.append(timer);
      }
      const prompt = document.createElement("div");
      prompt.className = "lpk-prompt";
      prompt.setAttribute("part", "prompt");
      prompt.textContent = this.question.prompt;
      card.append(prompt);
      const useChoices = this.shouldUseChoices();
      if (!useChoices) {
        const input = document.createElement("input");
        input.className = "lpk-answer";
        input.setAttribute("part", "answer");
        input.value = this.answer;
        input.setAttribute("aria-label", strings.answerLabel);
        input.autocomplete = "off";
        input.inputMode = this.question.answerKind === "yesno" ? "text" : "decimal";
        input.addEventListener("input", () => {
          this.answer = input.value;
        });
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") this.submit();
        });
        card.append(input);
      }
      if (this.config.hints) {
        const hint = document.createElement("div");
        hint.className = "lpk-hint";
        hint.setAttribute("part", "hint");
        const text = this.question.hint ?? hintFor(this.question.answerKind, strings);
        hint.textContent = showHint ? `${strings.hintPrefix} ${text}` : text;
        card.append(hint);
      }
      if (useChoices) {
        const keys2 = document.createElement("div");
        keys2.className = "lpk-keys choices";
        keys2.setAttribute("part", "choices");
        const choices = buildChoices(this.question.answer, this.question.answerKind) ?? [];
        for (const label of choices) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lpk-key";
          btn.setAttribute("part", "choice");
          btn.textContent = label;
          btn.addEventListener("click", () => {
            playTap();
            this.answer = label;
            this.submit();
          });
          keys2.append(btn);
        }
        card.append(keys2);
        return;
      }
      if (this.config.keypad === "keyboard") {
        const actions = document.createElement("div");
        actions.className = "lpk-actions";
        const go = document.createElement("button");
        go.type = "button";
        go.className = "lpk-go";
        go.setAttribute("part", "go");
        go.textContent = strings.go;
        go.addEventListener("click", () => this.submit());
        actions.append(go);
        card.append(actions);
        return;
      }
      const keys = document.createElement("div");
      keys.className = `lpk-keys${this.question.answerKind === "integer" || this.question.answerKind === "decimal" ? " compact" : ""}`;
      keys.setAttribute("part", "keypad");
      const labels = keypadFor(this.question.answerKind, strings.go);
      for (const label of labels) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `lpk-key${label === strings.go || label === "GO" ? " go" : label === "\u232B" ? " warn" : ""}`;
        btn.setAttribute("part", "key");
        btn.textContent = label;
        if (!label) {
          btn.disabled = true;
          btn.style.visibility = "hidden";
        } else {
          btn.addEventListener("click", () => this.press(label));
        }
        keys.append(btn);
      }
      card.append(keys);
    }
    shouldUseChoices() {
      if (!this.question) return false;
      if (this.config.keypad === "choices") {
        return buildChoices(this.question.answer, this.question.answerKind) !== null;
      }
      if (this.config.keypad === "auto" && this.question.answerKind === "yesno") {
        return false;
      }
      return false;
    }
    press(label) {
      playTap();
      if (label === this.config.strings.go || label === "GO") {
        this.submit();
        return;
      }
      if (label === "\u232B") {
        this.answer = this.answer.slice(0, -1);
      } else {
        this.answer += label === "\u2423" ? " " : label;
      }
      const input = this.input();
      if (input) input.value = this.answer;
    }
    submit() {
      if (!this.resolveAsk) return;
      const elapsedMs = Date.now() - this.askedAt;
      const answer = this.answer.trim();
      const resolve = this.resolveAsk;
      this.resolveAsk = null;
      window.clearInterval(this.timerId);
      resolve({ answer, elapsedMs });
    }
    startTimer() {
      window.clearInterval(this.timerId);
      if (!this.config.timerEnabled) return;
      const bar = this.root.querySelector(".lpk-timer > span");
      const started = Date.now();
      const duration = this.config.timerMs;
      this.timerId = window.setInterval(() => {
        const left = Math.max(0, 1 - (Date.now() - started) / duration);
        if (bar) bar.style.transform = `scaleX(${left})`;
      }, 80);
    }
    burst() {
      const card = this.card();
      const layer = document.createElement("div");
      layer.className = "lpk-confetti";
      layer.setAttribute("part", "confetti");
      const colors = ["#ff4f9a", "#ffe14a", "#3ee08f", "#5b4dff", "#ff8a3d"];
      for (let i = 0; i < 28; i += 1) {
        const bit = document.createElement("i");
        bit.style.left = `${Math.random() * 100}%`;
        bit.style.background = colors[i % colors.length];
        bit.style.animationDelay = `${Math.random() * 0.2}s`;
        layer.append(bit);
      }
      card.append(layer);
    }
    onKey(event) {
      if (this.mode !== "question") return;
      if (event.key === "Enter") {
        event.preventDefault();
        this.submit();
      }
    }
  };
  function keypadFor(kind, go) {
    if (kind === "yesno") return ["yes", "no", "\u232B", go];
    if (kind === "integer") return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "\u232B", "0", go];
    if (kind === "decimal" || kind === "percent") {
      return ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", go];
    }
    if (kind === "fraction") return ["1", "2", "3", "\u232B", "4", "5", "6", "/", "7", "8", "9", go, "\u2423", "0", ".", ""];
    if (kind === "remainder") return ["1", "2", "3", "\u232B", "4", "5", "6", "r", "7", "8", "9", go, "", "0", "", ""];
    if (kind === "ratio") return ["1", "2", "3", "\u232B", "4", "5", "6", ":", "7", "8", "9", go, "", "0", "", ""];
    return ["1", "2", "3", "\u232B", "4", "5", "6", "/", "7", "8", "9", "r", ".", "0", ":", go];
  }
  function hintFor(kind, strings) {
    if (kind === "fraction") return strings.hintFraction;
    if (kind === "remainder") return strings.hintRemainder;
    if (kind === "yesno") return strings.hintYesNo;
    if (kind === "ratio") return strings.hintRatio;
    return strings.hintDefault;
  }
  function escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // src/index.ts
  var overlay = null;
  var session = null;
  var playerName = "Player";
  var currentLevel = "P1";
  var currentTopics;
  var config = resolveConfig();
  var ready = Promise.resolve();
  var listeners = {
    correct: /* @__PURE__ */ new Set(),
    wrong: /* @__PURE__ */ new Set(),
    streak: /* @__PURE__ */ new Set()
  };
  function emit(event, payload) {
    for (const handler of listeners[event]) {
      handler(payload);
    }
  }
  function ensureDom() {
    if (typeof document === "undefined") {
      throw new Error("Learning Power-up SDK needs a browser document");
    }
    overlay ??= new Overlay(config);
    overlay.applyConfig(config);
  }
  function hintForQuestion(question) {
    if (!config.hints) return null;
    return question.hint ?? null;
  }
  async function collectAnswer(question, options, attempt, attemptsLeft, showHint) {
    if (options.render) {
      const started = Date.now();
      return new Promise((resolve) => {
        const submit = (answer) => {
          resolve({ answer, elapsedMs: Date.now() - started });
        };
        void options.render?.({
          question: {
            id: question.id,
            topicId: question.topicId,
            level: question.level,
            prompt: question.prompt,
            answerKind: question.answerKind,
            hint: question.hint
          },
          attempt,
          attemptsLeft,
          hint: showHint ? hintForQuestion(question) : config.hints ? question.hint ?? null : null,
          submit
        });
      });
    }
    ensureDom();
    return overlay.present(question, { attempt, showHint });
  }
  async function init(options = {}) {
    config = resolveConfig(options, config);
    playerName = options.playerName ?? playerName;
    setSoundEnabled(config.sound);
    currentLevel = options.level ?? currentLevel;
    currentTopics = options.topics ?? currentTopics;
    ensureDom();
    ready = (async () => {
      if (options.showPickerOnInit !== false) {
        const picked = await overlay.pick(currentLevel, currentTopics);
        currentLevel = picked.level;
        currentTopics = picked.topics;
      }
      session = new PracticeSession({ level: currentLevel, topics: currentTopics });
    })();
    await ready;
  }
  async function showPicker() {
    ensureDom();
    const picked = await overlay.pick(currentLevel, currentTopics);
    currentLevel = picked.level;
    currentTopics = picked.topics;
    session = new PracticeSession({ level: currentLevel, topics: currentTopics });
  }
  async function ask(options = {}) {
    await ready;
    if (!options.render) {
      ensureDom();
    }
    if (!session) {
      session = new PracticeSession({ level: options.level ?? currentLevel, topics: currentTopics });
    }
    if (options.level && options.level !== currentLevel) {
      currentLevel = options.level;
      session = new PracticeSession({ level: currentLevel, topics: currentTopics });
    }
    const question = session.nextQuestion(options.topic);
    const maxAttempts = config.attempts;
    let attemptsUsed = 0;
    let submitted = { answer: "", elapsedMs: 0 };
    let checked = checkAnswer(question, "");
    while (attemptsUsed < maxAttempts) {
      attemptsUsed += 1;
      submitted = await collectAnswer(
        question,
        options,
        attemptsUsed,
        maxAttempts - attemptsUsed + 1,
        attemptsUsed > 1
      );
      checked = checkAnswer(question, submitted.answer);
      if (checked.correct || attemptsUsed >= maxAttempts) {
        break;
      }
      if (!options.render) {
        await overlay.showRetry(config.hints ? question.hint ?? null : null);
      }
    }
    const outcome = session.submit(submitted.answer, { elapsedMs: submitted.elapsedMs });
    const payload = {
      correct: outcome.correct,
      bonus: outcome.bonus,
      powerUp: outcome.powerUp,
      points: session.getScore().points,
      streak: outcome.streak
    };
    if (outcome.correct) {
      playCorrect();
      emit("correct", payload);
      if (outcome.streak >= 3) {
        playStreak();
        emit("streak", payload);
      }
    } else {
      playWrong();
      emit("wrong", payload);
    }
    const hideFeedback = config.hideFeedback || Boolean(options.render);
    if (!hideFeedback) {
      const display = outcome.powerUp ? config.powerUps[outcome.powerUp] : config.powerUps.spark;
      const info = {
        correct: outcome.correct,
        expected: outcome.expected,
        powerUp: outcome.powerUp,
        powerUpName: display.name,
        points: outcome.points,
        streak: outcome.streak,
        attemptsUsed
      };
      await overlay.showFeedback(info);
    }
    writeScore({
      name: playerName,
      points: session.getScore().points,
      bestStreak: session.getScore().bestStreak,
      at: Date.now()
    });
    return {
      correct: outcome.correct,
      bonus: outcome.bonus,
      powerUp: outcome.powerUp,
      points: outcome.points
    };
  }
  function on(event, handler) {
    listeners[event].add(handler);
    return () => listeners[event].delete(handler);
  }
  function onCorrect(handler) {
    return on("correct", handler);
  }
  function onWrong(handler) {
    return on("wrong", handler);
  }
  function onStreak(handler) {
    return on("streak", handler);
  }
  function getScore() {
    const score = session?.getScore();
    return {
      points: score?.points ?? 0,
      streak: score?.streak ?? 0,
      bestStreak: score?.bestStreak ?? 0
    };
  }
  function getLeaderboard() {
    return readLeaderboard();
  }
  function destroy() {
    overlay?.destroy();
    overlay = null;
    session = null;
    playerName = "Player";
    currentLevel = "P1";
    currentTopics = void 0;
    config = resolveConfig();
    ready = Promise.resolve();
  }
  var api = {
    init,
    ask,
    showPicker,
    on,
    onCorrect,
    onWrong,
    onStreak,
    getScore,
    getLeaderboard,
    destroy,
    createSession
  };
  var index_default = api;
  if (typeof window !== "undefined") {
    window.LearningPowerUp = api;
  }
  return __toCommonJS(index_exports);
})();
//# sourceMappingURL=index.umd.js.map