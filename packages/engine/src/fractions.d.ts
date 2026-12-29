export interface Fraction {
    n: number;
    d: number;
}
export declare function gcd(a: number, b: number): number;
export declare function lcm(a: number, b: number): number;
export declare function simplify(frac: Fraction): Fraction;
export declare function formatFraction(frac: Fraction, mixed?: boolean): string;
export declare function addFrac(a: Fraction, b: Fraction): Fraction;
export declare function subFrac(a: Fraction, b: Fraction): Fraction;
export declare function mulFrac(a: Fraction, b: Fraction): Fraction;
export declare function divFrac(a: Fraction, b: Fraction): Fraction;
export declare function fracValue(frac: Fraction): number;
export declare function parseFraction(raw: string): Fraction | null;
export declare function fractionsEqual(a: Fraction, b: Fraction): boolean;
//# sourceMappingURL=fractions.d.ts.map