import type { PowerUpId } from "./types.js";

export interface AskResult {
  correct: boolean;
  bonus: number;
  powerUp: PowerUpId | null;
  points: number;
}

export interface InitOptions {
  level?: "P1" | "P2" | "P3" | "P4" | "P5" | "P6";
  topics?: string[];
  theme?: "candy" | "space" | "jungle";
  playerName?: string;
  sound?: boolean;
  showPickerOnInit?: boolean;
}

declare const LearningPowerUp: {
  init(options?: InitOptions): Promise<void>;
  ask(options?: { topic?: string; level?: InitOptions["level"] }): Promise<AskResult>;
  onCorrect(handler: (payload: AskResult & { streak: number }) => void): () => void;
  getScore(): { points: number; streak: number; bestStreak: number };
};

export default LearningPowerUp;
