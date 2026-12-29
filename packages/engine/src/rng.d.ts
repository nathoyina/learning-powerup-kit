/** Mulberry32 — small seeded PRNG so tests can reproduce questions. */
export declare class Rng {
    private state;
    constructor(seed?: number);
    next(): number;
    int(min: number, max: number): number;
    pick<T>(items: readonly T[]): T;
    bool(p?: number): boolean;
    shuffle<T>(items: T[]): T[];
}
export declare function randomSeed(): number;
//# sourceMappingURL=rng.d.ts.map