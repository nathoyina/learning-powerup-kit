import type { KitStrings, PowerUpDisplay, PowerUpId } from "./types.js";
export declare const DEFAULT_STRINGS: KitStrings;
export declare const DEFAULT_POWER_UPS: Record<PowerUpId, PowerUpDisplay>;
export declare function mergeStrings(overrides?: Partial<KitStrings>): KitStrings;
export declare function mergePowerUps(overrides?: Partial<Record<PowerUpId, PowerUpDisplay>>): Record<PowerUpId, PowerUpDisplay>;
export declare function fillTemplate(template: string, values: Record<string, string | number>): string;
//# sourceMappingURL=strings.d.ts.map