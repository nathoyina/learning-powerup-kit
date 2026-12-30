import { createSession } from "./headless.js";
import type { AskOptions, AskResult, InitOptions, KitEvent, KitEventPayload, LeaderboardEntry } from "./types.js";
type Handler = (payload: KitEventPayload) => void;
export declare function init(options?: InitOptions): Promise<void>;
export declare function showPicker(): Promise<void>;
export declare function ask(options?: AskOptions): Promise<AskResult>;
export declare function on(event: KitEvent, handler: Handler): () => void;
export declare function onCorrect(handler: Handler): () => void;
export declare function onWrong(handler: Handler): () => void;
export declare function onStreak(handler: Handler): () => void;
export declare function getScore(): {
    points: number;
    streak: number;
    bestStreak: number;
};
export declare function getLeaderboard(): LeaderboardEntry[];
export declare function destroy(): void;
declare const api: {
    init: typeof init;
    ask: typeof ask;
    showPicker: typeof showPicker;
    on: typeof on;
    onCorrect: typeof onCorrect;
    onWrong: typeof onWrong;
    onStreak: typeof onStreak;
    getScore: typeof getScore;
    getLeaderboard: typeof getLeaderboard;
    destroy: typeof destroy;
    createSession: typeof createSession;
};
export default api;
export { createSession };
export type { HeadlessSession, HeadlessSessionOptions, HeadlessSubmitResult } from "./headless.js";
export type { PublicQuestion } from "./question.js";
export type { AskOptions, AskResult, FeedbackInfo, InitOptions, KitStrings, LeaderboardEntry, PowerUpDisplay, PowerUpId, PrimaryLevel, ThemeName, ThemeTokens, KeypadMode, } from "./types.js";
//# sourceMappingURL=index.d.ts.map