# Learning Power-up Kit

A plug-in kit that turns **any existing web game** into a primary school math game.

The game stays fun. At exciting moments — collecting a star, opening a chest, finishing a lap — the game asks this kit for a math question. A correct answer earns a power-up and bonus points. The competition of the original game is what makes the practice feel addictive.

This kit follows the **Singapore Primary Mathematics 2021 syllabus** (MOE). Topics are grouped by level **P1 to P6**, so students can choose work that suits them.

Product owner: **Nat**.

---

## What you get

1. **Question engine** — makes questions on the fly (no giant question bank). Checks answers, including equivalent fractions. Adapts difficulty. Awards points, streaks, speed bonus, and power-ups.
2. **Drop-in browser SDK** — one npm package or one script tag. Shows a colourful question popup that does not clash with the game’s own design.
3. **MCP server + Cursor rule** — helps an AI coding agent wire the kit into another game repo.

There is also a tiny demo game, **Star Dash**, so you can see the popup in action.

---

## 3-step quick start (add it to a game)

**Step 1.** Install or copy the SDK into the game.

```bash
pnpm add @learning-powerup/sdk
```

Or, for a simple HTML game, copy `packages/sdk/dist/index.umd.js` and add:

```html
<script src="./index.umd.js"></script>
```

**Step 2.** Start the kit and let the student pick a level.

```js
import LearningPowerUp from "@learning-powerup/sdk";

await LearningPowerUp.init({
  theme: "candy",
  showPickerOnInit: true,
});
```

**Step 3.** At a reward moment, ask a question and use the result.

```js
const result = await LearningPowerUp.ask();
if (result.correct) {
  player.score += result.bonus;
  player.powerUp = result.powerUp; // spark, shield, rocket, star-burst, mega-boost
}
```

The game decides what the reward means. The kit only reports `{ correct, bonus, powerUp, points }`.

---

## Run the demo

```bash
pnpm install
pnpm demo
```

Then open [http://localhost:4173](http://localhost:4173).

- Pick a Primary level and topics.
- Fly with arrow keys, WASD, or drag.
- Every 4 stars, a math power-up question appears.

Other useful commands:

```bash
pnpm test        # question engine tests
pnpm build       # build every package
pnpm api         # optional HTTP API on http://localhost:8787
pnpm mcp         # MCP server (stdio)
```

---

## Topics by level

These follow the Singapore Primary Mathematics 2021 syllabus. Students can pick a level, then pick topics.

| Level | Topics |
| --- | --- |
| **P1** | Addition within 20, subtraction within 20, addition within 100, subtraction within 100, multiplication within 40, division within 20 |
| **P2** | Addition within 1000, subtraction within 1000, multiplication tables 2/3/4/5/10, matching division facts, add like fractions, subtract like fractions |
| **P3** | Addition and subtraction within 10 000, tables 6/7/8/9, division with remainder, 3-digit ×/÷ 1 digit, simplify fractions, add/subtract related fractions |
| **P4** | Larger multiplication and division, factors and multiples, add/subtract unlike fractions, mixed numbers, decimals +/− and ×/÷ by 1 digit |
| **P5** | Order of operations, mixed-number +/−, multiply fractions, decimals ×/÷ 10/100/1000, percentages, rate |
| **P6** | Divide fractions, find the whole / percentage change, ratio, simple algebra, average |

Answer checking accepts equivalent forms where that is fair. For example, `2/4` is accepted for `1/2`, and mixed numbers match improper fractions.

---

## Use the MCP server with Cursor

The MCP server gives a coding agent the syllabus, SDK docs, sample questions, and integration advice.

1. Build the kit once: `pnpm install && pnpm build`
2. This repo already includes `.cursor/mcp.json`. In Cursor, enable the **learning-powerup-kit** MCP server.
3. Ask the agent to integrate the kit into a game. It can call:
   - `list_topics`
   - `get_sdk_docs`
   - `generate_sample_questions`
   - `suggest_integration_points`

A Cursor rule and skill in this repo tell the agent how to find reward moments, call `ask()`, map power-ups, and add a level/topic picker.

---

## First game to try: Pizza Rush

Nat’s game **Pizza Rush** is a natural first integration: [https://github.com/nathoyina/pizza-rush](https://github.com/nathoyina/pizza-rush)

This kit does **not** change that repo. When you are ready, open Pizza Rush in Cursor and ask the agent to plug in Learning Power-up Kit at shop reward moments.

---

## Nat’s standard request

When someone asks for a new primary math game, keep this requirement in view:

> Can you help me create a game for primary school math on different concepts such as addition up to 20, subtraction up to 20, addition up to 100, subtraction up to 100, addition up to 1000, subtraction up to 1000, multiplication, addition of fractions, subtraction of fractions etc, that has this same fun and competition element as this game? Make sure that you classify the topics by level and allow different choices so students of different levels can choose the game suitable for them. Make it very fun, colourful, challenging and addictive for primary school students. Follow the Singapore Primary Math 2021 syllabus

---

## For developers

Monorepo layout:

- `packages/engine` — question generation, checking, adaptive difficulty, scoring
- `packages/api` — optional HTTP API (`/topics`, `/generate`, `/check`)
- `packages/sdk` — browser overlay, picker, events, local leaderboard
- `packages/mcp` — Cursor / MCP tools
- `apps/demo` — Star Dash sample game

SDK events: `onCorrect`, `onWrong`, `onStreak`. Helpers: `getScore()`, `getLeaderboard()`, `showPicker()`.
