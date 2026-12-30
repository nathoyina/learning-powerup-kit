import { type PrimaryLevel, type Question } from "@learning-powerup/engine";
import type { FeedbackInfo, ResolvedConfig } from "./types.js";
export interface PickerResult {
    level: PrimaryLevel;
    topics: string[];
}
export declare class Overlay {
    private host;
    private root;
    private mode;
    private config;
    private selectedLevel;
    private selectedTopics;
    private answer;
    private question;
    private askedAt;
    private timerId;
    private resolveAsk;
    private resolvePicker;
    private stylesheetLink;
    constructor(config: ResolvedConfig);
    applyConfig(config: ResolvedConfig): void;
    destroy(): void;
    pick(level: PrimaryLevel, topics?: string[]): Promise<PickerResult>;
    present(question: Question, options?: {
        attempt?: number;
        showHint?: boolean;
    }): Promise<{
        answer: string;
        elapsedMs: number;
    }>;
    showRetry(hint: string | null): Promise<void>;
    showFeedback(options: FeedbackInfo): Promise<void>;
    private applyTokens;
    private applyStylesheet;
    private open;
    private close;
    private wrap;
    private card;
    private input;
    private renderChrome;
    private renderChromeRefresh;
    private renderPicker;
    private renderQuestion;
    private shouldUseChoices;
    private press;
    private submit;
    private startTimer;
    private burst;
    private onKey;
}
//# sourceMappingURL=overlay.d.ts.map