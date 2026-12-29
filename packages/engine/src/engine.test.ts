import { describe, expect, it } from "vitest";
import { checkAnswer } from "./check.js";
import { generateQuestion } from "./generate.js";
import { parseFraction, simplify } from "./fractions.js";
import { PracticeSession } from "./session.js";
import { TOPICS } from "./syllabus.js";
import { applyAnswer, createScoreState, multiplierForStreak } from "./scoring.js";
import { createAdaptiveState, recordAdaptive } from "./adaptive.js";

function numbersInPrompt(prompt: string): number[] {
  return [...prompt.matchAll(/-?\d+(?:\.\d+)?/g)].map((match) => Number(match[0]));
}

describe("syllabus coverage", () => {
  it("has topics for every primary level", () => {
    for (const level of ["P1", "P2", "P3", "P4", "P5", "P6"] as const) {
      expect(TOPICS.some((topic) => topic.level === level)).toBe(true);
    }
  });

  it("includes the core Nat topics", () => {
    const ids = TOPICS.map((topic) => topic.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "p1-add-within-20",
        "p1-sub-within-20",
        "p1-add-within-100",
        "p1-sub-within-100",
        "p2-add-within-1000",
        "p2-sub-within-1000",
        "p2-mul-tables",
        "p2-frac-add-like",
        "p2-frac-sub-like",
        "p4-frac-add-unlike",
        "p4-frac-sub-unlike",
      ]),
    );
  });
});

describe("question generation and checking", () => {
  for (const topic of TOPICS) {
    it(`generates valid ${topic.id} questions`, () => {
      for (let i = 0; i < 40; i += 1) {
        const question = generateQuestion({
          topicId: topic.id,
          difficulty: ((i % 5) + 1) as 1 | 2 | 3 | 4 | 5,
          seed: 1000 + i * 17,
        });
        expect(question.topicId).toBe(topic.id);
        expect(question.prompt.length).toBeGreaterThan(2);
        expect(question.answer.length).toBeGreaterThan(0);

        const checked = checkAnswer(question, question.answer);
        expect(checked.correct, `${topic.id} should accept its own answer ${question.answer}`).toBe(
          true,
        );

        if (topic.answerKind === "integer") {
          const value = Number(question.answer);
          expect(Number.isInteger(value)).toBe(true);
          if (topic.level === "P1" || topic.level === "P2" || topic.level === "P3") {
            expect(value).toBeGreaterThanOrEqual(0);
          }
        }

        if (topic.id.includes("add-within-20") || topic.id.includes("sub-within-20")) {
          for (const n of numbersInPrompt(question.prompt)) {
            expect(n).toBeGreaterThanOrEqual(0);
            expect(n).toBeLessThanOrEqual(20);
          }
          expect(Number(question.answer)).toBeLessThanOrEqual(20);
        }

        if (topic.id.includes("within-100") && topic.level === "P1") {
          expect(Number(question.answer)).toBeLessThanOrEqual(100);
          expect(Number(question.answer)).toBeGreaterThanOrEqual(0);
        }

        if (topic.id === "p2-add-within-1000" || topic.id === "p2-sub-within-1000") {
          expect(Number(question.answer)).toBeLessThanOrEqual(1000);
          expect(Number(question.answer)).toBeGreaterThanOrEqual(0);
        }

        if (topic.id === "p3-add-within-10000" || topic.id === "p3-sub-within-10000") {
          expect(Number(question.answer)).toBeLessThanOrEqual(10000);
          expect(Number(question.answer)).toBeGreaterThanOrEqual(0);
        }

        if (topic.answerKind === "fraction") {
          const parsed = parseFraction(question.answer);
          expect(parsed).not.toBeNull();
          if (parsed && !question.answer.includes(" ")) {
            const simple = simplify(parsed);
            expect(parsed.n).toBe(simple.n);
            expect(parsed.d).toBe(simple.d);
          }
          if (parsed && parsed.d !== 1) {
            const equivalent = `${parsed.n * 2}/${parsed.d * 2}`;
            expect(checkAnswer(question, equivalent).correct).toBe(true);
          }
        }
      }
    });
  }
});

describe("answer checking", () => {
  it("accepts equivalent simplified fractions", () => {
    const question = generateQuestion({ topicId: "p2-frac-add-like", seed: 42, difficulty: 2 });
    const parsed = parseFraction(question.answer);
    expect(parsed).not.toBeNull();
    if (!parsed) return;
    expect(checkAnswer(question, `${parsed.n * 3}/${parsed.d * 3}`).correct).toBe(true);
    expect(checkAnswer(question, "999/1000").correct).toBe(false);
  });

  it("accepts mixed numbers for improper answers", () => {
    const question = {
      id: "t",
      topicId: "p4-frac-mixed",
      level: "P4" as const,
      prompt: "Write 7/4 as a mixed number.",
      answer: "1 3/4",
      answerKind: "fraction" as const,
      difficulty: 2 as const,
    };
    expect(checkAnswer(question, "7/4").correct).toBe(true);
    expect(checkAnswer(question, "1 3/4").correct).toBe(true);
    expect(checkAnswer(question, "1 6/8").correct).toBe(true);
  });

  it("accepts remainder forms", () => {
    const question = generateQuestion({ topicId: "p3-div-remainder", seed: 7 });
    expect(checkAnswer(question, question.answer).correct).toBe(true);
    expect(checkAnswer(question, question.answer.replace(" r ", " remainder ")).correct).toBe(true);
  });
});

describe("scoring and adaptive difficulty", () => {
  it("awards streak multipliers and power-ups", () => {
    let state = createScoreState();
    for (let i = 0; i < 5; i += 1) {
      const result = applyAnswer(state, true, 2, 1200);
      state = result.state;
      expect(result.outcome.correct).toBe(true);
      expect(result.outcome.powerUp).toBeTruthy();
    }
    expect(state.streak).toBe(5);
    expect(multiplierForStreak(5)).toBe(3);
    expect(state.points).toBeGreaterThan(50);
  });

  it("raises difficulty after a streak and lowers after misses", () => {
    let state = createAdaptiveState(2);
    state = recordAdaptive(state, true);
    state = recordAdaptive(state, true);
    state = recordAdaptive(state, true);
    expect(state.difficulty).toBeGreaterThanOrEqual(3);
    state = recordAdaptive(state, false);
    state = recordAdaptive(state, false);
    expect(state.difficulty).toBeLessThan(5);
  });

  it("runs a practice session", () => {
    const session = new PracticeSession({ level: "P1", topics: ["p1-add-within-20"], seed: 99 });
    const question = session.nextQuestion();
    const outcome = session.submit(question.answer, { elapsedMs: 1500 });
    expect(outcome.correct).toBe(true);
    expect(outcome.powerUp).toBe("spark");
    expect(session.getScore().points).toBeGreaterThan(0);
  });
});
