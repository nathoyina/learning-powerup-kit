import {
  LEVELS,
  LEVEL_LABELS,
  getTopic,
  topicsForLevel,
  type PrimaryLevel,
  type Question,
} from "@learning-powerup/engine";
import { OVERLAY_CSS } from "./styles.js";
import { isSoundEnabled, playTap, setSoundEnabled } from "./sounds.js";
import type { ThemeName } from "./types.js";

export interface PickerResult {
  level: PrimaryLevel;
  topics: string[];
}

type OverlayMode = "hidden" | "picker" | "question";

export class Overlay {
  private host: HTMLDivElement;
  private root: ShadowRoot;
  private mode: OverlayMode = "hidden";
  private theme: ThemeName = "candy";
  private selectedLevel: PrimaryLevel = "P1";
  private selectedTopics = new Set<string>();
  private answer = "";
  private question: Question | null = null;
  private askedAt = 0;
  private timerId = 0;
  private resolveAsk: ((value: { answer: string; elapsedMs: number }) => void) | null = null;
  private resolvePicker: ((value: PickerResult) => void) | null = null;

  constructor() {
    this.host = document.createElement("div");
    this.host.id = "learning-powerup-overlay";
    this.root = this.host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = OVERLAY_CSS;
    this.root.append(style);
    const wrap = document.createElement("div");
    wrap.className = "lpk-root";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML = `<div class="lpk-card" part="card"></div>`;
    this.root.append(wrap);
    document.body.append(this.host);
    this.root.addEventListener("keydown", (event) => this.onKey(event as KeyboardEvent));
  }

  setTheme(theme: ThemeName): void {
    this.theme = theme;
  }

  destroy(): void {
    this.host.remove();
  }

  async pick(level: PrimaryLevel, topics?: string[]): Promise<PickerResult> {
    this.selectedLevel = level;
    this.selectedTopics = new Set(topics && topics.length > 0 ? topics : topicsForLevel(level).map((t) => t.id));
    this.mode = "picker";
    this.renderPicker();
    this.open();
    return new Promise((resolve) => {
      this.resolvePicker = resolve;
    });
  }

  async present(question: Question): Promise<{ answer: string; elapsedMs: number }> {
    this.question = question;
    this.answer = "";
    this.askedAt = Date.now();
    this.mode = "question";
    this.renderQuestion();
    this.open();
    this.startTimer();
    queueMicrotask(() => this.input()?.focus());
    return new Promise((resolve) => {
      this.resolveAsk = resolve;
    });
  }

  showFeedback(options: {
    correct: boolean;
    expected: string;
    powerUp: string | null;
    points: number;
    streak: number;
  }): Promise<void> {
    const card = this.card();
    this.root.querySelector(".lpk-keys")?.remove();
    this.root.querySelector(".lpk-timer")?.remove();
    this.root.querySelector(".lpk-hint")?.remove();
    const result = document.createElement("div");
    result.className = "lpk-result";
    result.textContent = options.correct ? "Yes! Power-up unlocked!" : `Almost! Answer: ${options.expected}`;
    const power = document.createElement("div");
    power.className = "lpk-power";
    power.textContent = options.correct
      ? `${labelPower(options.powerUp)}  ·  +${options.points}  ·  streak ${options.streak}`
      : "Keep going — the next star is yours!";
    card.append(result, power);
    if (options.correct && options.streak >= 3) {
      this.burst();
    }
    return new Promise((resolve) => {
      window.setTimeout(() => {
        this.close();
        resolve();
      }, options.correct ? 1100 : 1400);
    });
  }

  private open(): void {
    this.wrap().classList.add("open");
    this.card().classList.remove("theme-space", "theme-jungle");
    if (this.theme !== "candy") {
      this.card().classList.add(`theme-${this.theme}`);
    }
  }

  private close(): void {
    this.wrap().classList.remove("open");
    this.mode = "hidden";
    window.clearInterval(this.timerId);
  }

  private wrap(): HTMLElement {
    return this.root.querySelector(".lpk-root") as HTMLElement;
  }

  private card(): HTMLElement {
    return this.root.querySelector(".lpk-card") as HTMLElement;
  }

  private input(): HTMLInputElement | null {
    return this.root.querySelector(".lpk-answer");
  }

  private renderChrome(title: string, subtitle: string): void {
    const card = this.card();
    card.innerHTML = `
      <div class="lpk-top">
        <div class="lpk-badge">Math Power-up</div>
        <button class="lpk-iconbtn sound" type="button" aria-label="Toggle sound">${isSoundEnabled() ? "🔊" : "🔇"}</button>
      </div>
      <h2 class="lpk-title">${title}</h2>
      <p class="lpk-sub">${subtitle}</p>
    `;
    card.querySelector(".sound")?.addEventListener("click", () => {
      setSoundEnabled(!isSoundEnabled());
      this.renderChromeRefresh();
    });
  }

  private renderChromeRefresh(): void {
    if (this.mode === "picker") this.renderPicker();
    if (this.mode === "question" && this.question) this.renderQuestion();
  }

  private renderPicker(): void {
    this.renderChrome("Pick your level!", "Choose a Primary level, then the topics you want to practise.");
    const card = this.card();
    const levels = document.createElement("div");
    levels.className = "lpk-levels";
    for (const level of LEVELS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-choice${level === this.selectedLevel ? " active" : ""}`;
      btn.textContent = level;
      btn.title = LEVEL_LABELS[level];
      btn.addEventListener("click", () => {
        playTap();
        this.selectedLevel = level;
        this.selectedTopics = new Set(topicsForLevel(level).map((topic) => topic.id));
        this.renderPicker();
      });
      levels.append(btn);
    }
    const topics = document.createElement("div");
    topics.className = "lpk-topics";
    topics.style.marginTop = "12px";
    for (const topic of topicsForLevel(this.selectedLevel)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-choice${this.selectedTopics.has(topic.id) ? " active" : ""}`;
      btn.textContent = topic.shortName;
      btn.addEventListener("click", () => {
        playTap();
        if (this.selectedTopics.has(topic.id)) {
          if (this.selectedTopics.size > 1) this.selectedTopics.delete(topic.id);
        } else {
          this.selectedTopics.add(topic.id);
        }
        this.renderPicker();
      });
      topics.append(btn);
    }
    const actions = document.createElement("div");
    actions.className = "lpk-actions";
    const go = document.createElement("button");
    go.type = "button";
    go.className = "lpk-go";
    go.textContent = "Let's play!";
    go.addEventListener("click", () => {
      playTap();
      const result = { level: this.selectedLevel, topics: [...this.selectedTopics] };
      this.close();
      this.resolvePicker?.(result);
      this.resolvePicker = null;
    });
    actions.append(go);
    card.append(levels, topics, actions);
  }

  private renderQuestion(): void {
    if (!this.question) return;
    const topicName = getTopic(this.question.topicId)?.name ?? "Math";
    this.renderChrome("Power-up question!", `${LEVEL_LABELS[this.question.level]} · ${topicName}`);
    const card = this.card();
    const timer = document.createElement("div");
    timer.className = "lpk-timer";
    timer.innerHTML = "<span></span>";
    const prompt = document.createElement("div");
    prompt.className = "lpk-prompt";
    prompt.textContent = this.question.prompt;
    const input = document.createElement("input");
    input.className = "lpk-answer";
    input.value = this.answer;
    input.setAttribute("aria-label", "Your answer");
    input.autocomplete = "off";
    input.inputMode = this.question.answerKind === "yesno" ? "text" : "decimal";
    input.addEventListener("input", () => {
      this.answer = input.value;
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") this.submit();
    });
    const hint = document.createElement("div");
    hint.className = "lpk-hint";
    hint.textContent = this.question.hint ?? hintFor(this.question.answerKind);
    const keys = document.createElement("div");
    keys.className = `lpk-keys${this.question.answerKind === "integer" || this.question.answerKind === "decimal" ? " compact" : ""}`;
    const labels = keypadFor(this.question.answerKind);
    for (const label of labels) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-key${label === "GO" ? " go" : label === "⌫" ? " warn" : ""}`;
      btn.textContent = label;
      if (!label) {
        btn.disabled = true;
        btn.style.visibility = "hidden";
      } else {
        btn.addEventListener("click", () => this.press(label));
      }
      keys.append(btn);
    }
    card.append(timer, prompt, input, hint, keys);
  }

  private press(label: string): void {
    playTap();
    if (label === "GO") {
      this.submit();
      return;
    }
    if (label === "⌫") {
      this.answer = this.answer.slice(0, -1);
    } else {
      this.answer += label === "␣" ? " " : label;
    }
    const input = this.input();
    if (input) input.value = this.answer;
  }

  private submit(): void {
    if (!this.resolveAsk) return;
    const elapsedMs = Date.now() - this.askedAt;
    const answer = this.answer.trim();
    const resolve = this.resolveAsk;
    this.resolveAsk = null;
    window.clearInterval(this.timerId);
    resolve({ answer, elapsedMs });
  }

  private startTimer(): void {
    const bar = this.root.querySelector(".lpk-timer > span") as HTMLElement | null;
    const started = Date.now();
    const duration = 12000;
    window.clearInterval(this.timerId);
    this.timerId = window.setInterval(() => {
      const left = Math.max(0, 1 - (Date.now() - started) / duration);
      if (bar) bar.style.transform = `scaleX(${left})`;
    }, 80);
  }

  private burst(): void {
    const card = this.card();
    const layer = document.createElement("div");
    layer.className = "lpk-confetti";
    const colors = ["#ff4f9a", "#ffe14a", "#3ee08f", "#5b4dff", "#ff8a3d"];
    for (let i = 0; i < 28; i += 1) {
      const bit = document.createElement("i");
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = colors[i % colors.length]!;
      bit.style.animationDelay = `${Math.random() * 0.2}s`;
      layer.append(bit);
    }
    card.append(layer);
  }

  private onKey(event: KeyboardEvent): void {
    if (this.mode !== "question") return;
    if (event.key === "Enter") {
      event.preventDefault();
      this.submit();
    }
  }
}

function keypadFor(kind: Question["answerKind"]): string[] {
  if (kind === "yesno") return ["yes", "no", "⌫", "GO"];
  if (kind === "integer") return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "GO"];
  if (kind === "decimal" || kind === "percent") {
    return ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "GO"];
  }
  if (kind === "fraction") return ["1", "2", "3", "⌫", "4", "5", "6", "/", "7", "8", "9", "GO", "␣", "0", ".", ""];
  if (kind === "remainder") return ["1", "2", "3", "⌫", "4", "5", "6", "r", "7", "8", "9", "GO", "", "0", "", ""];
  if (kind === "ratio") return ["1", "2", "3", "⌫", "4", "5", "6", ":", "7", "8", "9", "GO", "", "0", "", ""];
  return ["1", "2", "3", "⌫", "4", "5", "6", "/", "7", "8", "9", "r", ".", "0", ":", "GO"];
}

function hintFor(kind: Question["answerKind"]): string {
  if (kind === "fraction") return "Fractions like 1/2 or 1 1/2 are both okay.";
  if (kind === "remainder") return "Example: 5 r 2";
  if (kind === "yesno") return "Tap yes or no.";
  if (kind === "ratio") return "You can type 2:3 or a number.";
  return "Type your answer, then tap GO!";
}

function labelPower(powerUp: string | null): string {
  switch (powerUp) {
    case "shield":
      return "Shield!";
    case "rocket":
      return "Rocket boost!";
    case "star-burst":
      return "Star burst!";
    case "mega-boost":
      return "MEGA BOOST!";
    default:
      return "Spark!";
  }
}
