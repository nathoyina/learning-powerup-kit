import { PracticeSession, checkAnswer, type Question } from "@learning-powerup/engine";
import { buildChoices } from "./choices.js";
import { writeScore } from "./leaderboard.js";
import type { PublicQuestion } from "./question.js";
import type { AskResult, PowerUpId, PrimaryLevel } from "./types.js";

export interface HeadlessSessionOptions {
  level?: PrimaryLevel;
  topics?: string[];
  seed?: number;
  playerName?: string;
}

export interface HeadlessSubmitResult extends AskResult {
  streak: number;
  expected: string;
  attemptsUsed: number;
}

export interface HeadlessSession {
  nextQuestion(topicId?: string): PublicQuestion;
  submit(answer: string, options?: { elapsedMs?: number }): HeadlessSubmitResult;
  getScore(): { points: number; streak: number; bestStreak: number };
  getCurrent(): PublicQuestion | null;
}

function toPublic(question: Question): PublicQuestion {
  return {
    id: question.id,
    topicId: question.topicId,
    level: question.level,
    prompt: question.prompt,
    answerKind: question.answerKind,
    hint: question.hint,
    choices: buildChoices(question.answer, question.answerKind) ?? undefined,
  };
}

export function createSession(options: HeadlessSessionOptions = {}): HeadlessSession {
  const session = new PracticeSession({
    level: options.level,
    topics: options.topics,
    seed: options.seed,
  });
  const playerName = options.playerName ?? "Player";
  let attemptsUsed = 0;
  let current: Question | null = null;

  return {
    nextQuestion(topicId?: string) {
      current = session.nextQuestion(topicId);
      attemptsUsed = 0;
      return toPublic(current);
    },
    submit(answer: string, submitOptions?: { elapsedMs?: number }) {
      if (!current) {
        throw new Error("No question is active");
      }
      attemptsUsed += 1;
      const checked = checkAnswer(current, answer);
      const outcome = session.submit(answer, { elapsedMs: submitOptions?.elapsedMs });
      current = null;
      writeScore({
        name: playerName,
        points: session.getScore().points,
        bestStreak: session.getScore().bestStreak,
        at: Date.now(),
      });
      return {
        correct: outcome.correct,
        bonus: outcome.bonus,
        powerUp: outcome.powerUp as PowerUpId | null,
        points: outcome.points,
        streak: outcome.streak,
        expected: checked.expected,
        attemptsUsed,
      };
    },
    getScore() {
      const score = session.getScore();
      return {
        points: score.points,
        streak: score.streak,
        bestStreak: score.bestStreak,
      };
    },
    getCurrent() {
      return current ? toPublic(current) : null;
    },
  };
}
