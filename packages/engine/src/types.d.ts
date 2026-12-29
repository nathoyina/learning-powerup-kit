export type PrimaryLevel = "P1" | "P2" | "P3" | "P4" | "P5" | "P6";
export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type AnswerKind = "integer" | "decimal" | "fraction" | "remainder" | "percent" | "ratio" | "yesno";
export type PowerUpId = "spark" | "shield" | "rocket" | "star-burst" | "mega-boost";
export interface Topic {
    id: string;
    name: string;
    shortName: string;
    level: PrimaryLevel;
    strand: string;
    syllabusRef: string;
    description: string;
    answerKind: AnswerKind;
}
export interface Question {
    id: string;
    topicId: string;
    level: PrimaryLevel;
    prompt: string;
    /** Canonical expected answer used for display after a miss. */
    answer: string;
    answerKind: AnswerKind;
    difficulty: Difficulty;
    hint?: string;
    /** Optional structured payload for generators/tests. */
    meta?: Record<string, string | number | boolean>;
}
export interface CheckResult {
    correct: boolean;
    normalised: string;
    expected: string;
}
export interface ScoreState {
    points: number;
    streak: number;
    bestStreak: number;
    correctCount: number;
    wrongCount: number;
    lastPowerUp: PowerUpId | null;
}
export interface AskOutcome {
    correct: boolean;
    bonus: number;
    powerUp: PowerUpId | null;
    points: number;
    streak: number;
    multiplier: number;
    speedBonus: number;
    expected: string;
}
export interface AdaptiveState {
    difficulty: Difficulty;
    recent: boolean[];
    streak: number;
}
export interface GenerateOptions {
    topicId?: string;
    level?: PrimaryLevel;
    topics?: string[];
    difficulty?: Difficulty;
    seed?: number;
}
export interface SubmitOptions {
    elapsedMs?: number;
}
//# sourceMappingURL=types.d.ts.map