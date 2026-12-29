import type { AskOutcome, PowerUpId, ScoreState } from "./types.js";

export function createScoreState(): ScoreState {
  return {
    points: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    lastPowerUp: null,
  };
}

export function multiplierForStreak(streak: number): number {
  if (streak >= 8) return 4;
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function powerUpForStreak(streak: number): PowerUpId {
  if (streak >= 8) return "mega-boost";
  if (streak >= 5) return "star-burst";
  if (streak >= 3) return "rocket";
  if (streak >= 2) return "shield";
  return "spark";
}

export function speedBonusFor(elapsedMs: number | undefined, difficulty: number): number {
  if (elapsedMs === undefined) {
    return 0;
  }
  const target = 4000 + difficulty * 1500;
  if (elapsedMs <= target * 0.45) return 8;
  if (elapsedMs <= target * 0.75) return 5;
  if (elapsedMs <= target) return 2;
  return 0;
}

export function applyAnswer(
  state: ScoreState,
  correct: boolean,
  difficulty: number,
  elapsedMs?: number,
): { state: ScoreState; outcome: AskOutcome } {
  if (!correct) {
    const next: ScoreState = {
      ...state,
      streak: 0,
      wrongCount: state.wrongCount + 1,
      lastPowerUp: null,
    };
    return {
      state: next,
      outcome: {
        correct: false,
        bonus: 0,
        powerUp: null,
        points: 0,
        streak: 0,
        multiplier: 1,
        speedBonus: 0,
        expected: "",
      },
    };
  }

  const streak = state.streak + 1;
  const multiplier = multiplierForStreak(streak);
  const speedBonus = speedBonusFor(elapsedMs, difficulty);
  const base = 10 + difficulty * 2;
  const points = base * multiplier + speedBonus;
  const powerUp = powerUpForStreak(streak);
  const next: ScoreState = {
    points: state.points + points,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    correctCount: state.correctCount + 1,
    wrongCount: state.wrongCount,
    lastPowerUp: powerUp,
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
      expected: "",
    },
  };
}
