import type { KitStrings, PowerUpDisplay, PowerUpId } from "./types.js";

export const DEFAULT_STRINGS: KitStrings = {
  badge: "Math Power-up",
  pickerTitle: "Pick your level!",
  pickerSubtitle: "Choose a Primary level, then the topics you want to practise.",
  play: "Let's play!",
  questionTitle: "Power-up question!",
  answerLabel: "Your answer",
  go: "GO",
  soundOn: "🔊",
  soundOff: "🔇",
  correct: "Yes! Power-up unlocked!",
  wrong: "Almost! Answer: {answer}",
  tryAgain: "Try again!",
  hintPrefix: "Hint:",
  keepGoing: "Keep going — the next star is yours!",
  hintDefault: "Type your answer, then tap GO!",
  hintFraction: "Fractions like 1/2 or 1 1/2 are both okay.",
  hintRemainder: "Example: 5 r 2",
  hintYesNo: "Tap yes or no.",
  hintRatio: "You can type 2:3 or a number.",
};

export const DEFAULT_POWER_UPS: Record<PowerUpId, PowerUpDisplay> = {
  spark: { name: "Spark!", icon: "✨" },
  shield: { name: "Shield!", icon: "🛡️" },
  rocket: { name: "Rocket boost!", icon: "🚀" },
  "star-burst": { name: "Star burst!", icon: "🌟" },
  "mega-boost": { name: "MEGA BOOST!", icon: "💥" },
};

export function mergeStrings(overrides?: Partial<KitStrings>): KitStrings {
  return { ...DEFAULT_STRINGS, ...overrides };
}

export function mergePowerUps(
  overrides?: Partial<Record<PowerUpId, PowerUpDisplay>>,
): Record<PowerUpId, PowerUpDisplay> {
  return {
    spark: { ...DEFAULT_POWER_UPS.spark, ...overrides?.spark },
    shield: { ...DEFAULT_POWER_UPS.shield, ...overrides?.shield },
    rocket: { ...DEFAULT_POWER_UPS.rocket, ...overrides?.rocket },
    "star-burst": { ...DEFAULT_POWER_UPS["star-burst"], ...overrides?.["star-burst"] },
    "mega-boost": { ...DEFAULT_POWER_UPS["mega-boost"], ...overrides?.["mega-boost"] },
  };
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
