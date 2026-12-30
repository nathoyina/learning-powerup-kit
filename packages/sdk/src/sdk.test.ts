import { afterEach, describe, expect, it } from "vitest";
import { buildChoices } from "./choices.js";
import { resolveConfig } from "./config.js";
import { createSession } from "./headless.js";
import { ask, destroy, init } from "./index.js";
import { readLeaderboard } from "./leaderboard.js";
import { DEFAULT_STRINGS, mergeStrings } from "./strings.js";

afterEach(() => {
  destroy();
  document.body.innerHTML = "";
});

describe("leaderboard storage", () => {
  it("returns an empty list when storage is missing", () => {
    expect(Array.isArray(readLeaderboard())).toBe(true);
  });
});

describe("customisation helpers", () => {
  it("keeps default copy when no strings are passed", () => {
    expect(mergeStrings().play).toBe("Let's play!");
    expect(DEFAULT_STRINGS.badge).toBe("Math Power-up");
  });

  it("overrides only the strings a game provides", () => {
    const strings = mergeStrings({ play: "Go!", badge: "Pizza Maths" });
    expect(strings.play).toBe("Go!");
    expect(strings.badge).toBe("Pizza Maths");
    expect(strings.pickerTitle).toBe(DEFAULT_STRINGS.pickerTitle);
  });

  it("resolves backwards-compatible defaults", () => {
    const config = resolveConfig();
    expect(config.theme).toBe("candy");
    expect(config.timerEnabled).toBe(true);
    expect(config.timerMs).toBe(12000);
    expect(config.keypad).toBe("auto");
    expect(config.attempts).toBe(1);
    expect(config.hints).toBe(true);
    expect(config.confetti).toBe(true);
    expect(config.hideFeedback).toBe(false);
    expect(config.powerUps.spark.name).toBe("Spark!");
  });

  it("turns the timer off and accepts a custom duration", () => {
    expect(resolveConfig({ timer: false }).timerEnabled).toBe(false);
    expect(resolveConfig({ timer: { durationMs: 8000 } }).timerMs).toBe(8000);
  });

  it("builds multiple-choice options that include the correct integer", () => {
    const choices = buildChoices("12", "integer");
    expect(choices).toContain("12");
    expect(choices?.length).toBe(4);
  });

  it("does not invent choices for fraction questions", () => {
    expect(buildChoices("1/2", "fraction")).toBeNull();
  });
});

describe("headless session", () => {
  it("asks, checks, scores, and keeps the public result shape", () => {
    const session = createSession({ level: "P1", topics: ["p1-add-within-20"], seed: 7, playerName: "Aisha" });
    const question = session.nextQuestion();
    expect(question.prompt.length).toBeGreaterThan(0);
    expect(question).not.toHaveProperty("answer");
    const result = session.submit("0", { elapsedMs: 1200 });
    expect(result).toEqual(
      expect.objectContaining({
        correct: expect.any(Boolean),
        bonus: expect.any(Number),
        points: expect.any(Number),
        streak: expect.any(Number),
        expected: expect.any(String),
      }),
    );
    expect(result).toHaveProperty("powerUp");
    expect(session.getScore().points).toBe(result.points);
  });

  it("marks the expected answer as correct on a matching session", () => {
    const first = createSession({ level: "P2", topics: ["p2-mul-tables"], seed: 21 });
    first.nextQuestion("p2-mul-tables");
    const miss = first.submit("not-an-answer");
    expect(miss.correct).toBe(false);

    const second = createSession({ level: "P2", topics: ["p2-mul-tables"], seed: 21 });
    second.nextQuestion("p2-mul-tables");
    const hit = second.submit(miss.expected);
    expect(hit.correct).toBe(true);
    expect(hit.bonus).toBeGreaterThan(0);
  });
});

describe("ask() backwards compatibility and custom UI", () => {
  it("returns { correct, bonus, powerUp, points } for a custom render callback", async () => {
    await init({ showPickerOnInit: false, level: "P1", topics: ["p1-add-within-20"], sound: false });
    const pending = ask({
      topic: "p1-add-within-20",
      render: ({ submit }) => {
        submit("0");
      },
    });
    const result = await pending;
    expect(Object.keys(result).sort()).toEqual(["bonus", "correct", "points", "powerUp"]);
    expect(typeof result.correct).toBe("boolean");
    expect(typeof result.bonus).toBe("number");
    expect(typeof result.points).toBe("number");
  });

  it("applies custom strings, tokens, and power-up names on the overlay", async () => {
    const initPromise = init({
      showPickerOnInit: true,
      sound: false,
      theme: "space",
      tokens: { accent: "#ffcc00", goText: "#1b1140", radius: "12px" },
      strings: { pickerTitle: "Choose your mission", play: "Launch!" },
      powerUps: { spark: { name: "Star spark", icon: "⭐" } },
    });
    await expect.poll(() => document.querySelector("#learning-powerup-overlay")).toBeTruthy();
    const host = document.querySelector("#learning-powerup-overlay") as HTMLElement;
    const root = host.shadowRoot!;
    expect(root.querySelector(".lpk-title")?.textContent).toBe("Choose your mission");
    expect(root.querySelector(".lpk-go")?.textContent).toBe("Launch!");
    expect(host.style.getPropertyValue("--lpk-accent")).toBe("#ffcc00");
    expect(host.style.getPropertyValue("--lpk-go-text")).toBe("#1b1140");
    expect(host.style.getPropertyValue("--lpk-radius")).toBe("12px");
    expect(host.dataset.theme).toBe("space");
    (root.querySelector(".lpk-go") as HTMLButtonElement).click();
    await initPromise;
  });

  it("can hide the on-screen keypad", async () => {
    await init({
      showPickerOnInit: false,
      sound: false,
      keypad: "keyboard",
      timer: false,
      hideFeedback: true,
      feedbackMs: 10,
    });
    const pending = ask({ topic: "p1-add-within-20" });
    await expect.poll(() => document.querySelector("#learning-powerup-overlay")?.shadowRoot?.querySelector(".lpk-answer")).toBeTruthy();
    const host = document.querySelector("#learning-powerup-overlay") as HTMLElement;
    const root = host.shadowRoot!;
    expect(root.querySelector(".lpk-keys")).toBeNull();
    expect(root.querySelector(".lpk-timer")).toBeNull();
    const input = root.querySelector(".lpk-answer") as HTMLInputElement;
    input.value = "1";
    input.dispatchEvent(new Event("input"));
    (root.querySelector(".lpk-go") as HTMLButtonElement).click();
    const result = await pending;
    expect(result).toHaveProperty("correct");
  });
});
