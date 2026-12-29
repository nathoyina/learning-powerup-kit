import { createAdaptiveState, recordAdaptive } from "./adaptive.js";
import { checkAnswer } from "./check.js";
import { generateQuestion } from "./generate.js";
import { applyAnswer, createScoreState } from "./scoring.js";
import { resolveTopics } from "./syllabus.js";
import type {
  AdaptiveState,
  AskOutcome,
  GenerateOptions,
  PrimaryLevel,
  Question,
  ScoreState,
  SubmitOptions,
} from "./types.js";

export interface SessionOptions {
  level?: PrimaryLevel;
  topics?: string[];
  seed?: number;
}

export class PracticeSession {
  readonly level: PrimaryLevel;
  readonly topicIds: string[];
  private seed: number;
  private adaptive = new Map<string, AdaptiveState>();
  private score: ScoreState = createScoreState();
  private current: Question | null = null;
  private askedAt = 0;

  constructor(options: SessionOptions = {}) {
    this.level = options.level ?? "P1";
    this.topicIds = resolveTopics({
      level: this.level,
      topics: options.topics,
    }).map((topic) => topic.id);
    this.seed = options.seed ?? Date.now();
  }

  getScore(): ScoreState {
    return { ...this.score };
  }

  getCurrent(): Question | null {
    return this.current;
  }

  nextQuestion(topicId?: string): Question {
    const chosen =
      topicId ??
      this.topicIds[Math.abs(this.seed) % this.topicIds.length]!;
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    const state = this.adaptive.get(chosen) ?? createAdaptiveState();
    this.adaptive.set(chosen, state);
    const options: GenerateOptions = {
      topicId: chosen,
      difficulty: state.difficulty,
      seed: this.seed,
    };
    this.current = generateQuestion(options);
    this.askedAt = Date.now();
    return this.current;
  }

  submit(raw: string, options: SubmitOptions = {}): AskOutcome {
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
}
