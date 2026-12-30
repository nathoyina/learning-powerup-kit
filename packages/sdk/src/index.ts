import { PracticeSession, checkAnswer, type Question } from "@learning-powerup/engine";
import { resolveConfig } from "./config.js";
import { createSession } from "./headless.js";
import { Overlay } from "./overlay.js";
import { readLeaderboard, writeScore } from "./leaderboard.js";
import { playCorrect, playStreak, playWrong, setSoundEnabled } from "./sounds.js";
import type {
  AskOptions,
  AskResult,
  FeedbackInfo,
  InitOptions,
  KitEvent,
  KitEventPayload,
  LeaderboardEntry,
  PrimaryLevel,
  ResolvedConfig,
} from "./types.js";

type Handler = (payload: KitEventPayload) => void;

let overlay: Overlay | null = null;
let session: PracticeSession | null = null;
let playerName = "Player";
let currentLevel: PrimaryLevel = "P1";
let currentTopics: string[] | undefined;
let config: ResolvedConfig = resolveConfig();
let ready: Promise<void> = Promise.resolve();
const listeners: Record<KitEvent, Set<Handler>> = {
  correct: new Set(),
  wrong: new Set(),
  streak: new Set(),
};

function emit(event: KitEvent, payload: KitEventPayload): void {
  for (const handler of listeners[event]) {
    handler(payload);
  }
}

function ensureDom(): void {
  if (typeof document === "undefined") {
    throw new Error("Learning Power-up SDK needs a browser document");
  }
  overlay ??= new Overlay(config);
  overlay.applyConfig(config);
}

function hintForQuestion(question: Question): string | null {
  if (!config.hints) return null;
  return question.hint ?? null;
}

async function collectAnswer(
  question: Question,
  options: AskOptions,
  attempt: number,
  attemptsLeft: number,
  showHint: boolean,
): Promise<{ answer: string; elapsedMs: number }> {
  if (options.render) {
    const started = Date.now();
    return new Promise((resolve) => {
      const submit = (answer: string) => {
        resolve({ answer, elapsedMs: Date.now() - started });
      };
      void options.render?.({
        question: {
          id: question.id,
          topicId: question.topicId,
          level: question.level,
          prompt: question.prompt,
          answerKind: question.answerKind,
          hint: question.hint,
        },
        attempt,
        attemptsLeft,
        hint: showHint ? hintForQuestion(question) : config.hints ? (question.hint ?? null) : null,
        submit,
      });
    });
  }
  ensureDom();
  return overlay!.present(question, { attempt, showHint });
}

export async function init(options: InitOptions = {}): Promise<void> {
  config = resolveConfig(options, config);
  playerName = options.playerName ?? playerName;
  setSoundEnabled(config.sound);
  currentLevel = options.level ?? currentLevel;
  currentTopics = options.topics ?? currentTopics;
  ensureDom();

  ready = (async () => {
    if (options.showPickerOnInit !== false) {
      const picked = await overlay!.pick(currentLevel, currentTopics);
      currentLevel = picked.level;
      currentTopics = picked.topics;
    }
    session = new PracticeSession({ level: currentLevel, topics: currentTopics });
  })();

  await ready;
}

export async function showPicker(): Promise<void> {
  ensureDom();
  const picked = await overlay!.pick(currentLevel, currentTopics);
  currentLevel = picked.level;
  currentTopics = picked.topics;
  session = new PracticeSession({ level: currentLevel, topics: currentTopics });
}

export async function ask(options: AskOptions = {}): Promise<AskResult> {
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
      attemptsUsed > 1,
    );
    checked = checkAnswer(question, submitted.answer);
    if (checked.correct || attemptsUsed >= maxAttempts) {
      break;
    }
    if (!options.render) {
      await overlay!.showRetry(config.hints ? (question.hint ?? null) : null);
    }
  }

  const outcome = session.submit(submitted.answer, { elapsedMs: submitted.elapsedMs });
  const payload: KitEventPayload = {
    correct: outcome.correct,
    bonus: outcome.bonus,
    powerUp: outcome.powerUp,
    points: session.getScore().points,
    streak: outcome.streak,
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
    const info: FeedbackInfo = {
      correct: outcome.correct,
      expected: outcome.expected,
      powerUp: outcome.powerUp,
      powerUpName: display.name,
      points: outcome.points,
      streak: outcome.streak,
      attemptsUsed,
    };
    await overlay!.showFeedback(info);
  }

  writeScore({
    name: playerName,
    points: session.getScore().points,
    bestStreak: session.getScore().bestStreak,
    at: Date.now(),
  });
  return {
    correct: outcome.correct,
    bonus: outcome.bonus,
    powerUp: outcome.powerUp,
    points: outcome.points,
  };
}

export function on(event: KitEvent, handler: Handler): () => void {
  listeners[event].add(handler);
  return () => listeners[event].delete(handler);
}

export function onCorrect(handler: Handler): () => void {
  return on("correct", handler);
}

export function onWrong(handler: Handler): () => void {
  return on("wrong", handler);
}

export function onStreak(handler: Handler): () => void {
  return on("streak", handler);
}

export function getScore(): { points: number; streak: number; bestStreak: number } {
  const score = session?.getScore();
  return {
    points: score?.points ?? 0,
    streak: score?.streak ?? 0,
    bestStreak: score?.bestStreak ?? 0,
  };
}

export function getLeaderboard(): LeaderboardEntry[] {
  return readLeaderboard();
}

export function destroy(): void {
  overlay?.destroy();
  overlay = null;
  session = null;
  playerName = "Player";
  currentLevel = "P1";
  currentTopics = undefined;
  config = resolveConfig();
  ready = Promise.resolve();
}

const api = {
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
  createSession,
};

export default api;

export { createSession };
export type { HeadlessSession, HeadlessSessionOptions, HeadlessSubmitResult } from "./headless.js";
export type { PublicQuestion } from "./question.js";
export type {
  AskOptions,
  AskResult,
  FeedbackInfo,
  InitOptions,
  KitStrings,
  LeaderboardEntry,
  PowerUpDisplay,
  PowerUpId,
  PrimaryLevel,
  ThemeName,
  ThemeTokens,
  KeypadMode,
} from "./types.js";

if (typeof window !== "undefined") {
  (window as unknown as { LearningPowerUp: typeof api }).LearningPowerUp = api;
}
