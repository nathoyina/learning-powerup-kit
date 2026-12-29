import type { AskOutcome, PrimaryLevel, Question, ScoreState, SubmitOptions } from "./types.js";
export interface SessionOptions {
    level?: PrimaryLevel;
    topics?: string[];
    seed?: number;
}
export declare class PracticeSession {
    readonly level: PrimaryLevel;
    readonly topicIds: string[];
    private seed;
    private adaptive;
    private score;
    private current;
    private askedAt;
    constructor(options?: SessionOptions);
    getScore(): ScoreState;
    getCurrent(): Question | null;
    nextQuestion(topicId?: string): Question;
    submit(raw: string, options?: SubmitOptions): AskOutcome;
}
//# sourceMappingURL=session.d.ts.map