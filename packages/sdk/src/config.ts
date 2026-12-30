import { mergePowerUps, mergeStrings } from "./strings.js";
import type { InitOptions, ResolvedConfig, ThemeName } from "./types.js";

export function resolveConfig(options: InitOptions = {}, previous?: ResolvedConfig): ResolvedConfig {
  const timer = options.timer;
  const timerEnabled = timer === undefined ? (previous?.timerEnabled ?? true) : timer !== false;
  const timerMs =
    typeof timer === "object" && timer.durationMs
      ? timer.durationMs
      : (previous?.timerMs ?? 12000);

  return {
    theme: options.theme ?? previous?.theme ?? "candy",
    tokens: { ...previous?.tokens, ...options.tokens },
    fontFamily: options.fontFamily ?? options.tokens?.fontFamily ?? previous?.fontFamily,
    stylesheetUrl: options.stylesheetUrl ?? previous?.stylesheetUrl,
    strings: mergeStrings({ ...previous?.strings, ...options.strings }),
    powerUps: mergePowerUps({ ...previous?.powerUps, ...options.powerUps }),
    showPowerUpFeedback: options.showPowerUpFeedback ?? previous?.showPowerUpFeedback ?? true,
    formatFeedback: options.formatFeedback ?? previous?.formatFeedback,
    hideFeedback: options.hideFeedback ?? previous?.hideFeedback ?? false,
    feedbackMs: options.feedbackMs ?? previous?.feedbackMs ?? 1200,
    confetti: options.confetti ?? previous?.confetti ?? true,
    animations: options.animations ?? previous?.animations ?? true,
    timerEnabled,
    timerMs,
    keypad: options.keypad ?? previous?.keypad ?? "auto",
    attempts: Math.max(1, options.attempts ?? previous?.attempts ?? 1),
    hints: options.hints ?? previous?.hints ?? true,
    sound: options.sound ?? previous?.sound ?? true,
  };
}

export function themeClass(theme: ThemeName): string {
  return theme === "candy" ? "" : `theme-${theme}`;
}
