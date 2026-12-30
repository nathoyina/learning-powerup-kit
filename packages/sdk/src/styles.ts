export const OVERLAY_CSS = `
:host {
  all: initial;
  --lpk-font: "Trebuchet MS", "Segoe UI", sans-serif;
  --lpk-text: #1b1140;
  --lpk-card-bg: linear-gradient(180deg, #fff7d6 0%, #ffe3f3 48%, #d9f4ff 100%);
  --lpk-overlay: rgba(18, 10, 48, 0.62);
  --lpk-accent: #5b4dff;
  --lpk-badge-bg: #ff4f9a;
  --lpk-badge-text: #ffffff;
  --lpk-button-bg: #ffffff;
  --lpk-button-text: #1b1140;
  --lpk-go-bg: #3ee08f;
  --lpk-go-text: #ffffff;
  --lpk-radius: 28px;
  --lpk-prompt-size: clamp(32px, 7vw, 48px);
  --lpk-shadow: 0 18px 0 #ff7ab8, 0 28px 50px rgba(0,0,0,.28);
  font-family: var(--lpk-font);
}
:host([data-theme="space"]) {
  --lpk-text: #ffffff;
  --lpk-card-bg: linear-gradient(180deg, #1b1464 0%, #3b2bb5 55%, #6d4dff 100%);
  --lpk-badge-bg: #ffd84d;
  --lpk-badge-text: #1b1140;
  --lpk-shadow: 0 18px 0 #24186e, 0 28px 50px rgba(0,0,0,.4);
}
:host([data-theme="jungle"]) {
  --lpk-card-bg: linear-gradient(180deg, #e9ffd6 0%, #b8f27a 50%, #7ad37a 100%);
  --lpk-shadow: 0 18px 0 #2f8a3a, 0 28px 50px rgba(0,0,0,.28);
}
.lpk-root {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: none;
  align-items: center;
  justify-content: center;
  background: var(--lpk-overlay);
  backdrop-filter: blur(4px);
}
.lpk-root.open { display: flex; }
.lpk-card {
  width: min(560px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  overflow: auto;
  border-radius: var(--lpk-radius);
  padding: 22px 22px 18px;
  color: var(--lpk-text);
  background: var(--lpk-card-bg);
  box-shadow: var(--lpk-shadow);
  border: 5px solid #fff;
  position: relative;
  animation: pop .28s ease-out;
}
:host(.no-anim) .lpk-card { animation: none; }
@keyframes pop {
  from { transform: scale(.86) translateY(16px); opacity: 0; }
  to { transform: scale(1) translateY(0); opacity: 1; }
}
.lpk-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}
.lpk-badge {
  background: var(--lpk-badge-bg);
  color: var(--lpk-badge-text);
  font-weight: 800;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 14px;
}
.lpk-iconbtn {
  border: 0;
  border-radius: 14px;
  min-width: 44px;
  min-height: 44px;
  font-size: 20px;
  cursor: pointer;
  background: var(--lpk-button-bg);
  color: var(--lpk-button-text);
  box-shadow: 0 4px 0 #d7c4ff;
}
.lpk-title {
  font-size: clamp(26px, 5vw, 36px);
  font-weight: 900;
  margin: 4px 0 8px;
  line-height: 1.15;
}
.lpk-sub { font-size: 16px; margin: 0 0 14px; opacity: .9; }
.lpk-levels, .lpk-topics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.lpk-topics { grid-template-columns: 1fr 1fr; }
.lpk-choice {
  border: 0;
  border-radius: calc(var(--lpk-radius) * 0.64);
  min-height: 64px;
  padding: 10px;
  font-size: 18px;
  font-weight: 800;
  cursor: pointer;
  color: var(--lpk-button-text);
  background: var(--lpk-button-bg);
  box-shadow: 0 5px 0 #ffb3d4;
}
.lpk-choice:hover, .lpk-choice:focus-visible { transform: translateY(-1px); outline: 3px solid var(--lpk-accent); }
.lpk-choice.active { background: #ffe14a; box-shadow: 0 5px 0 #e0b400; }
.lpk-prompt {
  font-size: var(--lpk-prompt-size);
  font-weight: 900;
  text-align: center;
  margin: 8px 0 12px;
  letter-spacing: .5px;
}
.lpk-answer {
  width: 100%;
  box-sizing: border-box;
  font-size: 32px;
  font-weight: 800;
  text-align: center;
  border: 4px solid var(--lpk-accent);
  border-radius: calc(var(--lpk-radius) * 0.64);
  padding: 10px;
  margin-bottom: 12px;
  background: #fff;
  color: #1b1140;
}
.lpk-keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.lpk-keys.compact { grid-template-columns: repeat(3, 1fr); }
.lpk-keys.choices { grid-template-columns: 1fr 1fr; }
.lpk-key:disabled { visibility: hidden; }
.lpk-key {
  min-height: 52px;
  border: 0;
  border-radius: 16px;
  font-size: 22px;
  font-weight: 800;
  cursor: pointer;
  background: var(--lpk-button-bg);
  color: var(--lpk-button-text);
  box-shadow: 0 4px 0 #c9b8ff;
}
.lpk-key.go { background: var(--lpk-go-bg); box-shadow: 0 4px 0 #1ea864; }
.lpk-key.warn { background: #ffd36a; box-shadow: 0 4px 0 #d7a21a; }
.lpk-hint { text-align: center; min-height: 22px; font-weight: 700; }
.lpk-timer {
  height: 10px;
  background: rgba(255,255,255,.55);
  border-radius: 999px;
  overflow: hidden;
  margin: 8px 0 12px;
}
.lpk-timer > span {
  display: block;
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #3ee08f, #ffe14a, #ff4f9a);
  transform-origin: left center;
}
.lpk-result {
  text-align: center;
  font-size: 28px;
  font-weight: 900;
  margin: 8px 0;
}
.lpk-power {
  text-align: center;
  font-size: 20px;
  font-weight: 800;
  color: #8a1048;
}
:host([data-theme="space"]) .lpk-power { color: #ffe14a; }
.lpk-actions { display: flex; gap: 10px; margin-top: 14px; }
.lpk-go {
  flex: 1;
  min-height: 54px;
  border: 0;
  border-radius: calc(var(--lpk-radius) * 0.64);
  font-size: 20px;
  font-weight: 900;
  cursor: pointer;
  background: var(--lpk-accent);
  color: var(--lpk-go-text);
  box-shadow: 0 5px 0 #3428b8;
}
.lpk-confetti {
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.lpk-confetti i {
  position: absolute;
  top: -12px;
  width: 10px;
  height: 14px;
  border-radius: 2px;
  animation: fall 1.1s linear forwards;
}
@keyframes fall {
  to { transform: translateY(420px) rotate(240deg); opacity: .2; }
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
`;

export const TOKEN_VARS: Record<string, string> = {
  fontFamily: "--lpk-font",
  text: "--lpk-text",
  cardBackground: "--lpk-card-bg",
  overlay: "--lpk-overlay",
  accent: "--lpk-accent",
  badgeBackground: "--lpk-badge-bg",
  badgeText: "--lpk-badge-text",
  buttonBackground: "--lpk-button-bg",
  buttonText: "--lpk-button-text",
  goBackground: "--lpk-go-bg",
  goText: "--lpk-go-text",
  radius: "--lpk-radius",
  promptSize: "--lpk-prompt-size",
};
