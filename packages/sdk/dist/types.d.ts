export type PrimaryLevel = "P1" | "P2" | "P3" | "P4" | "P5" | "P6";
export type PowerUpId = "spark" | "shield" | "rocket" | "star-burst" | "mega-boost";
export type ThemeName = "candy" | "space" | "jungle";
export type KeypadMode = "auto" | "keypad" | "keyboard" | "choices";
export interface ThemeTokens {
    fontFamily?: string;
    text?: string;
    cardBackground?: string;
    overlay?: string;
    accent?: string;
    badgeBackground?: string;
    badgeText?: string;
    buttonBackground?: string;
    buttonText?: string;
    goBackground?: string;
    goText?: string;
    radius?: string;
    promptSize?: string;
}
export interface KitStrings {
    badge: string;
    pickerTitle: string;
    pickerSubtitle: string;
    play: string;
    questionTitle: string;
    answerLabel: string;
    go: string;
    soundOn: string;
    soundOff: string;
    correct: string;
    wrong: string;
    tryAgain: string;
    hintPrefix: string;
    keepGoing: string;
    hintDefault: string;
    hintFraction: string;
    hintRemainder: string;
    hintYesNo: string;
    hintRatio: string;
}
export interface PowerUpDisplay {
    name: string;
    icon?: string;
}
export interface FeedbackInfo {
    correct: boolean;
    expected: string;
    powerUp: PowerUpId | null;
    powerUpName: string;
    points: number;
    streak: number;
    attemptsUsed: number;
}
export interface InitOptions {
    level?: PrimaryLevel;
    topics?: string[];
    theme?: ThemeName;
    playerName?: string;
    sound?: boolean;
    showPickerOnInit?: boolean;
    tokens?: ThemeTokens;
    fontFamily?: string;
    stylesheetUrl?: string;
    strings?: Partial<KitStrings>;
    powerUps?: Partial<Record<PowerUpId, PowerUpDisplay>>;
    showPowerUpFeedback?: boolean;
    formatFeedback?: (info: FeedbackInfo) => string | null;
    hideFeedback?: boolean;
    feedbackMs?: number;
    confetti?: boolean;
    animations?: boolean;
    timer?: boolean | {
        durationMs?: number;
    };
    keypad?: KeypadMode;
    attempts?: number;
    hints?: boolean;
}
export interface AskRenderContext {
    question: import("./question.js").PublicQuestion;
    attempt: number;
    attemptsLeft: number;
    hint: string | null;
    submit: (answer: string) => void;
}
export interface AskOptions {
    topic?: string;
    level?: PrimaryLevel;
    render?: (context: AskRenderContext) => void | Promise<void>;
}
export interface AskResult {
    correct: boolean;
    bonus: number;
    powerUp: PowerUpId | null;
    points: number;
}
export interface LeaderboardEntry {
    name: string;
    points: number;
    bestStreak: number;
    at: number;
}
export type KitEvent = "correct" | "wrong" | "streak";
export interface KitEventPayload {
    correct: boolean;
    bonus: number;
    powerUp: PowerUpId | null;
    points: number;
    streak: number;
}
export interface ResolvedConfig {
    theme: ThemeName;
    tokens: ThemeTokens;
    fontFamily?: string;
    stylesheetUrl?: string;
    strings: KitStrings;
    powerUps: Record<PowerUpId, PowerUpDisplay>;
    showPowerUpFeedback: boolean;
    formatFeedback?: (info: FeedbackInfo) => string | null;
    hideFeedback: boolean;
    feedbackMs: number;
    confetti: boolean;
    animations: boolean;
    timerEnabled: boolean;
    timerMs: number;
    keypad: KeypadMode;
    attempts: number;
    hints: boolean;
    sound: boolean;
}
//# sourceMappingURL=types.d.ts.map