import {
  LEVELS,
  LEVEL_LABELS,
  getTopic,
  topicsForLevel,
  type PrimaryLevel,
  type Question,
} from "@learning-powerup/engine";
import { buildChoices } from "./choices.js";
import { OVERLAY_CSS, TOKEN_VARS } from "./styles.js";
import { fillTemplate } from "./strings.js";
import { isSoundEnabled, playTap, setSoundEnabled } from "./sounds.js";
import type { FeedbackInfo, ResolvedConfig, ThemeTokens } from "./types.js";

export interface PickerResult {
  level: PrimaryLevel;
  topics: string[];
}

type OverlayMode = "hidden" | "picker" | "question" | "retry";

export class Overlay {
  private host: HTMLDivElement;
  private root: ShadowRoot;
  private mode: OverlayMode = "hidden";
  private config: ResolvedConfig;
  private selectedLevel: PrimaryLevel = "P1";
  private selectedTopics = new Set<string>();
  private answer = "";
  private question: Question | null = null;
  private askedAt = 0;
  private timerId = 0;
  private resolveAsk: ((value: { answer: string; elapsedMs: number }) => void) | null = null;
  private resolvePicker: ((value: PickerResult) => void) | null = null;
  private stylesheetLink: HTMLLinkElement | null = null;

  constructor(config: ResolvedConfig) {
    this.config = config;
    this.host = document.createElement("div");
    this.host.id = "learning-powerup-overlay";
    this.host.setAttribute("part", "host");
    this.root = this.host.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = OVERLAY_CSS;
    this.root.append(style);
    const wrap = document.createElement("div");
    wrap.className = "lpk-root";
    wrap.setAttribute("part", "overlay");
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML = `<div class="lpk-card" part="card"></div>`;
    this.root.append(wrap);
    document.body.append(this.host);
    this.root.addEventListener("keydown", (event) => this.onKey(event as KeyboardEvent));
    this.applyConfig(config);
  }

  applyConfig(config: ResolvedConfig): void {
    this.config = config;
    this.host.dataset.theme = config.theme;
    this.host.classList.toggle("no-anim", !config.animations);
    this.applyTokens(config.tokens, config.fontFamily);
    this.applyStylesheet(config.stylesheetUrl);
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

  async present(question: Question, options?: { attempt?: number; showHint?: boolean }): Promise<{ answer: string; elapsedMs: number }> {
    this.question = question;
    this.answer = "";
    this.askedAt = Date.now();
    this.mode = "question";
    this.renderQuestion(options?.showHint ?? false);
    this.open();
    this.startTimer();
    queueMicrotask(() => this.input()?.focus());
    return new Promise((resolve) => {
      this.resolveAsk = resolve;
    });
  }

  showRetry(hint: string | null): Promise<void> {
    this.mode = "retry";
    const card = this.card();
    this.root.querySelector(".lpk-keys")?.remove();
    this.root.querySelector(".lpk-timer")?.remove();
    const result = document.createElement("div");
    result.className = "lpk-result";
    result.setAttribute("part", "feedback");
    result.textContent = this.config.strings.tryAgain;
    card.append(result);
    if (hint) {
      const hintEl = document.createElement("div");
      hintEl.className = "lpk-hint";
      hintEl.setAttribute("part", "hint");
      hintEl.textContent = `${this.config.strings.hintPrefix} ${hint}`;
      card.append(hintEl);
    }
    return new Promise((resolve) => {
      window.setTimeout(resolve, Math.min(900, this.config.feedbackMs));
    });
  }

  showFeedback(options: FeedbackInfo): Promise<void> {
    if (this.config.hideFeedback) {
      this.close();
      return Promise.resolve();
    }
    const card = this.card();
    this.root.querySelector(".lpk-keys")?.remove();
    this.root.querySelector(".lpk-timer")?.remove();
    this.root.querySelector(".lpk-hint")?.remove();
    const custom = this.config.formatFeedback?.(options);
    const result = document.createElement("div");
    result.className = "lpk-result";
    result.setAttribute("part", "feedback");
    if (custom === null) {
      result.textContent = "";
    } else if (typeof custom === "string") {
      result.textContent = custom;
    } else {
      result.textContent = options.correct
        ? this.config.strings.correct
        : fillTemplate(this.config.strings.wrong, { answer: options.expected });
    }
    card.append(result);
    if (this.config.showPowerUpFeedback && custom !== null) {
      const power = document.createElement("div");
      power.className = "lpk-power";
      power.setAttribute("part", "power");
      if (options.correct) {
        const display = options.powerUp ? this.config.powerUps[options.powerUp] : this.config.powerUps.spark;
        const label = display.icon ? `${display.icon} ${display.name}` : display.name;
        power.textContent = `${label}  ·  +${options.points}  ·  streak ${options.streak}`;
      } else {
        power.textContent = this.config.strings.keepGoing;
      }
      card.append(power);
    }
    if (options.correct && options.streak >= 3 && this.config.confetti) {
      this.burst();
    }
    return new Promise((resolve) => {
      window.setTimeout(() => {
        this.close();
        resolve();
      }, options.correct ? this.config.feedbackMs : Math.max(this.config.feedbackMs, 1400));
    });
  }

  private applyTokens(tokens: ThemeTokens, fontFamily?: string): void {
    for (const [key, cssVar] of Object.entries(TOKEN_VARS)) {
      const value = key === "fontFamily" ? (fontFamily ?? tokens.fontFamily) : tokens[key as keyof ThemeTokens];
      if (value) {
        this.host.style.setProperty(cssVar, value);
      } else {
        this.host.style.removeProperty(cssVar);
      }
    }
  }

  private applyStylesheet(url?: string): void {
    this.stylesheetLink?.remove();
    this.stylesheetLink = null;
    if (!url) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    this.root.prepend(link);
    this.stylesheetLink = link;
  }

  private open(): void {
    this.wrap().classList.add("open");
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
    const strings = this.config.strings;
    card.innerHTML = `
      <div class="lpk-top" part="header">
        <div class="lpk-badge" part="badge">${escapeHtml(strings.badge)}</div>
        <button class="lpk-iconbtn sound" part="sound" type="button" aria-label="Toggle sound">${isSoundEnabled() ? strings.soundOn : strings.soundOff}</button>
      </div>
      <h2 class="lpk-title" part="title">${escapeHtml(title)}</h2>
      <p class="lpk-sub" part="subtitle">${escapeHtml(subtitle)}</p>
    `;
    card.querySelector(".sound")?.addEventListener("click", () => {
      setSoundEnabled(!isSoundEnabled());
      this.renderChromeRefresh();
    });
  }

  private renderChromeRefresh(): void {
    if (this.mode === "picker") this.renderPicker();
    if (this.mode === "question" && this.question) this.renderQuestion(false);
  }

  private renderPicker(): void {
    const strings = this.config.strings;
    this.renderChrome(strings.pickerTitle, strings.pickerSubtitle);
    const card = this.card();
    const levels = document.createElement("div");
    levels.className = "lpk-levels";
    levels.setAttribute("part", "levels");
    for (const level of LEVELS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-choice${level === this.selectedLevel ? " active" : ""}`;
      btn.setAttribute("part", "choice");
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
    topics.setAttribute("part", "topics");
    topics.style.marginTop = "12px";
    for (const topic of topicsForLevel(this.selectedLevel)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-choice${this.selectedTopics.has(topic.id) ? " active" : ""}`;
      btn.setAttribute("part", "choice");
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
    go.setAttribute("part", "play");
    go.textContent = strings.play;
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

  private renderQuestion(showHint: boolean): void {
    if (!this.question) return;
    const strings = this.config.strings;
    const topicName = getTopic(this.question.topicId)?.name ?? "Math";
    this.renderChrome(strings.questionTitle, `${LEVEL_LABELS[this.question.level]} · ${topicName}`);
    const card = this.card();
    if (this.config.timerEnabled) {
      const timer = document.createElement("div");
      timer.className = "lpk-timer";
      timer.setAttribute("part", "timer");
      timer.innerHTML = "<span></span>";
      card.append(timer);
    }
    const prompt = document.createElement("div");
    prompt.className = "lpk-prompt";
    prompt.setAttribute("part", "prompt");
    prompt.textContent = this.question.prompt;
    card.append(prompt);

    const useChoices = this.shouldUseChoices();
    if (!useChoices) {
      const input = document.createElement("input");
      input.className = "lpk-answer";
      input.setAttribute("part", "answer");
      input.value = this.answer;
      input.setAttribute("aria-label", strings.answerLabel);
      input.autocomplete = "off";
      input.inputMode = this.question.answerKind === "yesno" ? "text" : "decimal";
      input.addEventListener("input", () => {
        this.answer = input.value;
      });
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") this.submit();
      });
      card.append(input);
    }

    if (this.config.hints) {
      const hint = document.createElement("div");
      hint.className = "lpk-hint";
      hint.setAttribute("part", "hint");
      const text = this.question.hint ?? hintFor(this.question.answerKind, strings);
      hint.textContent = showHint ? `${strings.hintPrefix} ${text}` : text;
      card.append(hint);
    }

    if (useChoices) {
      const keys = document.createElement("div");
      keys.className = "lpk-keys choices";
      keys.setAttribute("part", "choices");
      const choices = buildChoices(this.question.answer, this.question.answerKind) ?? [];
      for (const label of choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lpk-key";
        btn.setAttribute("part", "choice");
        btn.textContent = label;
        btn.addEventListener("click", () => {
          playTap();
          this.answer = label;
          this.submit();
        });
        keys.append(btn);
      }
      card.append(keys);
      return;
    }

    if (this.config.keypad === "keyboard") {
      const actions = document.createElement("div");
      actions.className = "lpk-actions";
      const go = document.createElement("button");
      go.type = "button";
      go.className = "lpk-go";
      go.setAttribute("part", "go");
      go.textContent = strings.go;
      go.addEventListener("click", () => this.submit());
      actions.append(go);
      card.append(actions);
      return;
    }

    const keys = document.createElement("div");
    keys.className = `lpk-keys${this.question.answerKind === "integer" || this.question.answerKind === "decimal" ? " compact" : ""}`;
    keys.setAttribute("part", "keypad");
    const labels = keypadFor(this.question.answerKind, strings.go);
    for (const label of labels) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lpk-key${label === strings.go || label === "GO" ? " go" : label === "⌫" ? " warn" : ""}`;
      btn.setAttribute("part", "key");
      btn.textContent = label;
      if (!label) {
        btn.disabled = true;
        btn.style.visibility = "hidden";
      } else {
        btn.addEventListener("click", () => this.press(label));
      }
      keys.append(btn);
    }
    card.append(keys);
  }

  private shouldUseChoices(): boolean {
    if (!this.question) return false;
    if (this.config.keypad === "choices") {
      return buildChoices(this.question.answer, this.question.answerKind) !== null;
    }
    if (this.config.keypad === "auto" && this.question.answerKind === "yesno") {
      return false;
    }
    return false;
  }

  private press(label: string): void {
    playTap();
    if (label === this.config.strings.go || label === "GO") {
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
    window.clearInterval(this.timerId);
    if (!this.config.timerEnabled) return;
    const bar = this.root.querySelector(".lpk-timer > span") as HTMLElement | null;
    const started = Date.now();
    const duration = this.config.timerMs;
    this.timerId = window.setInterval(() => {
      const left = Math.max(0, 1 - (Date.now() - started) / duration);
      if (bar) bar.style.transform = `scaleX(${left})`;
    }, 80);
  }

  private burst(): void {
    const card = this.card();
    const layer = document.createElement("div");
    layer.className = "lpk-confetti";
    layer.setAttribute("part", "confetti");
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

function keypadFor(kind: Question["answerKind"], go: string): string[] {
  if (kind === "yesno") return ["yes", "no", "⌫", go];
  if (kind === "integer") return ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", go];
  if (kind === "decimal" || kind === "percent") {
    return ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", go];
  }
  if (kind === "fraction") return ["1", "2", "3", "⌫", "4", "5", "6", "/", "7", "8", "9", go, "␣", "0", ".", ""];
  if (kind === "remainder") return ["1", "2", "3", "⌫", "4", "5", "6", "r", "7", "8", "9", go, "", "0", "", ""];
  if (kind === "ratio") return ["1", "2", "3", "⌫", "4", "5", "6", ":", "7", "8", "9", go, "", "0", "", ""];
  return ["1", "2", "3", "⌫", "4", "5", "6", "/", "7", "8", "9", "r", ".", "0", ":", go];
}

function hintFor(kind: Question["answerKind"], strings: ResolvedConfig["strings"]): string {
  if (kind === "fraction") return strings.hintFraction;
  if (kind === "remainder") return strings.hintRemainder;
  if (kind === "yesno") return strings.hintYesNo;
  if (kind === "ratio") return strings.hintRatio;
  return strings.hintDefault;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
