export type PrimaryLevel = "P1" | "P2" | "P3" | "P4" | "P5" | "P6";
export type PowerUpId = "spark" | "shield" | "rocket" | "star-burst" | "mega-boost";
export type ThemeName = "candy" | "space" | "jungle";
export interface InitOptions {
    level?: PrimaryLevel;
    topics?: string[];
    theme?: ThemeName;
    playerName?: string;
    sound?: boolean;
    showPickerOnInit?: boolean;
}
export interface AskOptions {
    topic?: string;
    level?: PrimaryLevel;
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
//# sourceMappingURL=types.d.ts.map