import { type PrimaryLevel, type Question } from "@learning-powerup/engine";
import type { ThemeName } from "./types.js";
export interface PickerResult {
    level: PrimaryLevel;
    topics: string[];
}
export declare class Overlay {
    private host;
    private root;
    private mode;
    private theme;
    private selectedLevel;
    private selectedTopics;
    private answer;
    private question;
    private askedAt;
    private timerId;
    private resolveAsk;
    private resolvePicker;
    constructor();
    setTheme(theme: ThemeName): void;
    destroy(): void;
    pick(level: PrimaryLevel, topics?: string[]): Promise<PickerResult>;
    present(question: Question): Promise<{
        answer: string;
        elapsedMs: number;
    }>;
    showFeedback(options: {
        correct: boolean;
        expected: string;
        powerUp: string | null;
        points: number;
        streak: number;
    }): Promise<void>;
    private open;
    private close;
    private wrap;
    private card;
    private input;
    private renderChrome;
    private renderChromeRefresh;
    private renderPicker;
    private renderQuestion;
    private press;
    private submit;
    private startTimer;
    private burst;
    private onKey;
}
//# sourceMappingURL=overlay.d.ts.map