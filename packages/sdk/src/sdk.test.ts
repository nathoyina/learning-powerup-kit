import { describe, expect, it } from "vitest";
import { readLeaderboard } from "./leaderboard.js";

describe("leaderboard storage", () => {
  it("returns an empty list when storage is missing", () => {
    expect(Array.isArray(readLeaderboard())).toBe(true);
  });
});
