import {
  PracticeSession,
  type PowerUpId,
  type PrimaryLevel,
} from "@learning-powerup/engine";
import { Overlay } from "./overlay.js";
import { readLeaderboard, writeScore } from "./leaderboard.js";
import { playCorrect, playStreak, playWrong, setSoundEnabled } from "./sounds.js";
import type {
  AskOptions,
  AskResult,
  InitOptions,
  KitEvent,
  KitEventPayload,
  LeaderboardEntry,
  ThemeName,
} from "./types.js";

type Handler = (payload: KitEventPayload) => void;

let overlay: Overlay | null = null;
let session: PracticeSession | null = null;
let playerName = "Player";
let currentLevel: PrimaryLevel = "P1";
let currentTopics: string[] | undefined;
let theme: ThemeName = "candy";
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
  overlay ??= new Overlay();
}

export async function init(options: InitOptions = {}): Promise<void> {
  ensureDom();
  theme = options.theme ?? "candy";
  overlay?.setTheme(theme);
  playerName = options.playerName ?? "Player";
  setSoundEnabled(options.sound ?? true);
  currentLevel = options.level ?? "P1";
  currentTopics = options.topics;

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
  ensureDom();
  if (!session) {
    session = new PracticeSession({ level: options.level ?? currentLevel, topics: currentTopics });
  }
  if (options.level && options.level !== currentLevel) {
    currentLevel = options.level;
    session = new PracticeSession({ level: currentLevel, topics: currentTopics });
  }
  const question = session.nextQuestion(options.topic);
  const submitted = await overlay!.present(question);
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
  await overlay!.showFeedback({
    correct: outcome.correct,
    expected: outcome.expected,
    powerUp: outcome.powerUp,
    points: outcome.points,
    streak: outcome.streak,
  });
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
};

export default api;

export type { AskOptions, AskResult, InitOptions, LeaderboardEntry, PowerUpId, PrimaryLevel, ThemeName };

if (typeof window !== "undefined") {
  (window as unknown as { LearningPowerUp: typeof api }).LearningPowerUp = api;
}
