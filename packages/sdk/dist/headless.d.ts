import type { PublicQuestion } from "./question.js";
import type { AskResult, PrimaryLevel } from "./types.js";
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
    submit(answer: string, options?: {
        elapsedMs?: number;
    }): HeadlessSubmitResult;
    getScore(): {
        points: number;
        streak: number;
        bestStreak: number;
    };
    getCurrent(): PublicQuestion | null;
}
export declare function createSession(options?: HeadlessSessionOptions): HeadlessSession;
//# sourceMappingURL=headless.d.ts.map