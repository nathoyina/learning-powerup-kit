import type { PrimaryLevel, Topic } from "./types.js";

export const LEVELS: PrimaryLevel[] = ["P1", "P2", "P3", "P4", "P5", "P6"];

export const LEVEL_LABELS: Record<PrimaryLevel, string> = {
  P1: "Primary 1",
  P2: "Primary 2",
  P3: "Primary 3",
  P4: "Primary 4",
  P5: "Primary 5",
  P6: "Primary 6",
};

/**
 * Topics follow the Singapore MOE Primary Mathematics Syllabus (2021),
 * focusing on Number and Algebra skills that work well as quick in-game questions.
 */
export const TOPICS: Topic[] = [
  {
    id: "p1-add-within-20",
    name: "Addition within 20",
    shortName: "Add to 20",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 2.7 mental calculation within 20",
    description: "Add numbers so the total is at most 20.",
    answerKind: "integer",
  },
  {
    id: "p1-sub-within-20",
    name: "Subtraction within 20",
    shortName: "Take from 20",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 2.7 mental calculation within 20",
    description: "Subtract within 20. Answers stay zero or more.",
    answerKind: "integer",
  },
  {
    id: "p1-add-within-100",
    name: "Addition within 100",
    shortName: "Add to 100",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 2.5 adding and subtracting within 100",
    description: "Add within 100, including tens and ones.",
    answerKind: "integer",
  },
  {
    id: "p1-sub-within-100",
    name: "Subtraction within 100",
    shortName: "Take from 100",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 2.5 adding and subtracting within 100",
    description: "Subtract within 100. Answers stay zero or more.",
    answerKind: "integer",
  },
  {
    id: "p1-mul-within-40",
    name: "Multiplication within 40",
    shortName: "Times within 40",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 3.3 multiplying within 40",
    description: "Early multiplication as equal groups, products up to 40.",
    answerKind: "integer",
  },
  {
    id: "p1-div-within-20",
    name: "Division within 20",
    shortName: "Share within 20",
    level: "P1",
    strand: "Whole Numbers",
    syllabusRef: "P1 3.4 dividing within 20",
    description: "Share or group numbers up to 20 with no remainder.",
    answerKind: "integer",
  },
  {
    id: "p2-add-within-1000",
    name: "Addition within 1000",
    shortName: "Add to 1000",
    level: "P2",
    strand: "Whole Numbers",
    syllabusRef: "P2 2.1 addition algorithms up to 3 digits",
    description: "Add 2-digit and 3-digit numbers within 1000.",
    answerKind: "integer",
  },
  {
    id: "p2-sub-within-1000",
    name: "Subtraction within 1000",
    shortName: "Take from 1000",
    level: "P2",
    strand: "Whole Numbers",
    syllabusRef: "P2 2.1 subtraction algorithms up to 3 digits",
    description: "Subtract within 1000. Answers stay zero or more.",
    answerKind: "integer",
  },
  {
    id: "p2-mul-tables",
    name: "Multiplication tables 2, 3, 4, 5, 10",
    shortName: "Times tables",
    level: "P2",
    strand: "Whole Numbers",
    syllabusRef: "P2 3.1 multiplication tables of 2, 3, 4, 5 and 10",
    description: "Facts from the 2, 3, 4, 5 and 10 times tables.",
    answerKind: "integer",
  },
  {
    id: "p2-div-tables",
    name: "Division facts 2, 3, 4, 5, 10",
    shortName: "Division facts",
    level: "P2",
    strand: "Whole Numbers",
    syllabusRef: "P2 3.4 multiplying and dividing within the multiplication tables",
    description: "Division facts that match the 2, 3, 4, 5 and 10 tables.",
    answerKind: "integer",
  },
  {
    id: "p2-frac-add-like",
    name: "Add like fractions",
    shortName: "Add like fractions",
    level: "P2",
    strand: "Fractions",
    syllabusRef: "P2 Fractions 2.1 adding like fractions within one whole",
    description: "Add fractions with the same denominator, within one whole.",
    answerKind: "fraction",
  },
  {
    id: "p2-frac-sub-like",
    name: "Subtract like fractions",
    shortName: "Subtract like fractions",
    level: "P2",
    strand: "Fractions",
    syllabusRef: "P2 Fractions 2.1 subtracting like fractions within one whole",
    description: "Subtract fractions with the same denominator, within one whole.",
    answerKind: "fraction",
  },
  {
    id: "p3-add-within-10000",
    name: "Addition within 10 000",
    shortName: "Add to 10 000",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 2.1 addition algorithms up to 4 digits",
    description: "Add up to 4-digit numbers.",
    answerKind: "integer",
  },
  {
    id: "p3-sub-within-10000",
    name: "Subtraction within 10 000",
    shortName: "Take from 10 000",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 2.1 subtraction algorithms up to 4 digits",
    description: "Subtract up to 4-digit numbers. Answers stay zero or more.",
    answerKind: "integer",
  },
  {
    id: "p3-mul-tables",
    name: "Multiplication tables 6, 7, 8, 9",
    shortName: "Times 6 to 9",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 3.1 multiplication tables of 6, 7, 8 and 9",
    description: "Facts from the 6, 7, 8 and 9 times tables.",
    answerKind: "integer",
  },
  {
    id: "p3-div-remainder",
    name: "Division with remainder",
    shortName: "Divide with remainder",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 3.3 division with remainder",
    description: "Divide and write the quotient and remainder.",
    answerKind: "remainder",
  },
  {
    id: "p3-mul-3by1",
    name: "Multiply up to 3 digits by 1 digit",
    shortName: "3-digit times",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 3.4 multiplication algorithms up to 3 digits by 1 digit",
    description: "Multiply a 2-digit or 3-digit number by a 1-digit number.",
    answerKind: "integer",
  },
  {
    id: "p3-div-3by1",
    name: "Divide up to 3 digits by 1 digit",
    shortName: "3-digit divide",
    level: "P3",
    strand: "Whole Numbers",
    syllabusRef: "P3 3.4 division algorithms up to 3 digits by 1 digit",
    description: "Divide a 2-digit or 3-digit number by a 1-digit number, no remainder.",
    answerKind: "integer",
  },
  {
    id: "p3-frac-simplify",
    name: "Simplify fractions",
    shortName: "Simplify fractions",
    level: "P3",
    strand: "Fractions",
    syllabusRef: "P3 Fractions 1.2 expressing a fraction in its simplest form",
    description: "Write a fraction in its simplest form.",
    answerKind: "fraction",
  },
  {
    id: "p3-frac-add-related",
    name: "Add related fractions",
    shortName: "Add related fractions",
    level: "P3",
    strand: "Fractions",
    syllabusRef: "P3 Fractions 2.1 adding two related fractions",
    description: "Add two related fractions within one whole.",
    answerKind: "fraction",
  },
  {
    id: "p3-frac-sub-related",
    name: "Subtract related fractions",
    shortName: "Subtract related fractions",
    level: "P3",
    strand: "Fractions",
    syllabusRef: "P3 Fractions 2.1 subtracting two related fractions",
    description: "Subtract two related fractions within one whole.",
    answerKind: "fraction",
  },
  {
    id: "p4-four-ops",
    name: "Four operations with larger numbers",
    shortName: "Four operations",
    level: "P4",
    strand: "Whole Numbers",
    syllabusRef: "P4 3.1–3.2 multiplication and division algorithms",
    description: "Multiply and divide larger whole numbers.",
    answerKind: "integer",
  },
  {
    id: "p4-factors-multiples",
    name: "Factors and multiples",
    shortName: "Factors & multiples",
    level: "P4",
    strand: "Whole Numbers",
    syllabusRef: "P4 2.1–2.5 factors and multiples",
    description: "Decide factors and multiples of small whole numbers.",
    answerKind: "yesno",
  },
  {
    id: "p4-frac-add-unlike",
    name: "Add unlike fractions",
    shortName: "Add unlike fractions",
    level: "P4",
    strand: "Fractions",
    syllabusRef: "P4 Fractions 3.1 adding fractions with two different denominators",
    description: "Add fractions with denominators up to 12.",
    answerKind: "fraction",
  },
  {
    id: "p4-frac-sub-unlike",
    name: "Subtract unlike fractions",
    shortName: "Subtract unlike fractions",
    level: "P4",
    strand: "Fractions",
    syllabusRef: "P4 Fractions 3.1 subtracting fractions with two different denominators",
    description: "Subtract fractions with denominators up to 12.",
    answerKind: "fraction",
  },
  {
    id: "p4-frac-mixed",
    name: "Mixed numbers and improper fractions",
    shortName: "Mixed numbers",
    level: "P4",
    strand: "Fractions",
    syllabusRef: "P4 Fractions 1.1 mixed numbers and improper fractions",
    description: "Convert between mixed numbers and improper fractions.",
    answerKind: "fraction",
  },
  {
    id: "p4-decimal-add-sub",
    name: "Add and subtract decimals",
    shortName: "Decimal +/−",
    level: "P4",
    strand: "Decimals",
    syllabusRef: "P4 Decimals 2.1 adding and subtracting decimals up to 2 decimal places",
    description: "Add and subtract decimals up to 2 decimal places.",
    answerKind: "decimal",
  },
  {
    id: "p4-decimal-mul-div",
    name: "Multiply and divide decimals by 1 digit",
    shortName: "Decimal ×/÷",
    level: "P4",
    strand: "Decimals",
    syllabusRef: "P4 Decimals 3.1 multiplying and dividing decimals by a 1-digit whole number",
    description: "Multiply or divide a decimal by a 1-digit whole number.",
    answerKind: "decimal",
  },
  {
    id: "p5-order-ops",
    name: "Order of operations",
    shortName: "Order of operations",
    level: "P5",
    strand: "Whole Numbers",
    syllabusRef: "P5 2.2–2.3 order of operations and brackets",
    description: "Use brackets and the order of operations.",
    answerKind: "integer",
  },
  {
    id: "p5-frac-mixed-add-sub",
    name: "Add and subtract mixed numbers",
    shortName: "Mixed +/−",
    level: "P5",
    strand: "Fractions",
    syllabusRef: "P5 Fractions 2.1 adding and subtracting mixed numbers",
    description: "Add and subtract mixed numbers.",
    answerKind: "fraction",
  },
  {
    id: "p5-frac-mul",
    name: "Multiply fractions",
    shortName: "Multiply fractions",
    level: "P5",
    strand: "Fractions",
    syllabusRef: "P5 Fractions 2.2–2.5 multiplying fractions",
    description: "Multiply fractions and whole numbers.",
    answerKind: "fraction",
  },
  {
    id: "p5-decimal-powers",
    name: "Decimals ×/÷ 10, 100, 1000",
    shortName: "Decimal place value",
    level: "P5",
    strand: "Decimals",
    syllabusRef: "P5 Decimals 1.1 multiplying and dividing decimals by 10, 100, 1000",
    description: "Multiply or divide decimals by 10, 100 or 1000.",
    answerKind: "decimal",
  },
  {
    id: "p5-percentage",
    name: "Percentage of a whole",
    shortName: "Percentages",
    level: "P5",
    strand: "Percentage",
    syllabusRef: "P5 Percentage 1.1–1.3 percentage of a whole",
    description: "Find a percentage of a whole, including friendly discounts.",
    answerKind: "decimal",
  },
  {
    id: "p5-rate",
    name: "Rate",
    shortName: "Rate",
    level: "P5",
    strand: "Rate",
    syllabusRef: "P5 Rate 1.1–1.2 rate, total amount, number of units",
    description: "Find rate, total amount or number of units.",
    answerKind: "decimal",
  },
  {
    id: "p6-frac-div",
    name: "Divide fractions",
    shortName: "Divide fractions",
    level: "P6",
    strand: "Fractions",
    syllabusRef: "P6 Fractions 1.1–1.2 dividing fractions",
    description: "Divide a fraction by a whole number or a proper fraction.",
    answerKind: "fraction",
  },
  {
    id: "p6-percentage",
    name: "Find the whole and percentage change",
    shortName: "Percentage change",
    level: "P6",
    strand: "Percentage",
    syllabusRef: "P6 Percentage 1.1–1.2 whole given a part; increase/decrease",
    description: "Find the whole, or a percentage increase or decrease.",
    answerKind: "decimal",
  },
  {
    id: "p6-ratio",
    name: "Ratio",
    shortName: "Ratio",
    level: "P6",
    strand: "Ratio",
    syllabusRef: "P6 Ratio 1.1–1.6 equivalent ratios and dividing a quantity",
    description: "Simplify ratios and find missing terms.",
    answerKind: "ratio",
  },
  {
    id: "p6-algebra",
    name: "Simple algebra",
    shortName: "Algebra",
    level: "P6",
    strand: "Algebra",
    syllabusRef: "P6 Algebra 1.4–1.5 evaluate expressions and simple equations",
    description: "Evaluate expressions and solve simple equations.",
    answerKind: "integer",
  },
  {
    id: "p6-average",
    name: "Average",
    shortName: "Average",
    level: "P6",
    strand: "Statistics",
    syllabusRef: "P6 Data Analysis 1.1–1.2 average, total and number of data",
    description: "Find the average of a small set of numbers.",
    answerKind: "decimal",
  },
];

const TOPIC_BY_ID = new Map(TOPICS.map((topic) => [topic.id, topic]));

export function getTopic(id: string): Topic | undefined {
  return TOPIC_BY_ID.get(id);
}

export function topicsForLevel(level: PrimaryLevel): Topic[] {
  return TOPICS.filter((topic) => topic.level === level);
}

export function listSyllabus(): Record<PrimaryLevel, Topic[]> {
  return {
    P1: topicsForLevel("P1"),
    P2: topicsForLevel("P2"),
    P3: topicsForLevel("P3"),
    P4: topicsForLevel("P4"),
    P5: topicsForLevel("P5"),
    P6: topicsForLevel("P6"),
  };
}

export function resolveTopics(options: {
  topicId?: string;
  level?: PrimaryLevel;
  topics?: string[];
}): Topic[] {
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
