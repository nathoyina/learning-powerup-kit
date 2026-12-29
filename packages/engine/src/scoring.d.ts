import type { AskOutcome, PowerUpId, ScoreState } from "./types.js";
export declare function createScoreState(): ScoreState;
export declare function multiplierForStreak(streak: number): number;
export declare function powerUpForStreak(streak: number): PowerUpId;
export declare function speedBonusFor(elapsedMs: number | undefined, difficulty: number): number;
export declare function applyAnswer(state: ScoreState, correct: boolean, difficulty: number, elapsedMs?: number): {
    state: ScoreState;
    outcome: AskOutcome;
};
//# sourceMappingURL=scoring.d.ts.map