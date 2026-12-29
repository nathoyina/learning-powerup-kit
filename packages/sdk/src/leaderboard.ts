import type { LeaderboardEntry } from "./types.js";

const KEY = "learning-powerup-leaderboard-v1";

export function readLeaderboard(): LeaderboardEntry[] {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeScore(entry: LeaderboardEntry): LeaderboardEntry[] {
  const next = [...readLeaderboard(), entry]
    .sort((a, b) => b.points - a.points || b.bestStreak - a.bestStreak)
    .slice(0, 10);
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(KEY, JSON.stringify(next));
  }
  return next;
}
