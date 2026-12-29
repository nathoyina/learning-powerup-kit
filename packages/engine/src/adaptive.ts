import type { AdaptiveState, Difficulty } from "./types.js";

const WINDOW = 8;

export function createAdaptiveState(start: Difficulty = 2): AdaptiveState {
  return { difficulty: start, recent: [], streak: 0 };
}

export function recordAdaptive(state: AdaptiveState, correct: boolean): AdaptiveState {
  const recent = [...state.recent, correct].slice(-WINDOW);
  const streak = correct ? state.streak + 1 : 0;
  const accuracy = recent.filter(Boolean).length / recent.length;
  let difficulty = state.difficulty;

  if (recent.length >= 3) {
    if (streak >= 3 && accuracy >= 0.75 && difficulty < 5) {
      difficulty = (difficulty + 1) as Difficulty;
    } else if ((!correct && recent.slice(-2).every((item) => item === false)) || accuracy <= 0.4) {
      if (difficulty > 1) {
        difficulty = (difficulty - 1) as Difficulty;
      }
    }
  }

  return { difficulty, recent, streak };
}
