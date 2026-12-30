export function buildChoices(answer: string, answerKind: string): string[] | null {
  if (answerKind === "yesno") {
    return ["yes", "no"];
  }
  if (answerKind !== "integer" && answerKind !== "percent") {
    return null;
  }
  const value = Number(answer);
  if (!Number.isFinite(value)) {
    return null;
  }
  const candidates = [value, value + 1, value - 1, value + 2, value + 10, Math.max(0, value - 2)];
  const unique: number[] = [];
  for (const candidate of candidates) {
    if (!unique.includes(candidate)) unique.push(candidate);
    if (unique.length === 4) break;
  }
  return unique.map(String).sort((a, b) => Number(a) - Number(b));
}
