# Learning Power-up Kit

A plug-in kit that turns **any existing web game** into a primary school math game.

The game stays fun. At exciting moments — collecting a star, opening a chest, finishing a lap — the game asks this kit for a math question. A correct answer earns a power-up and bonus points. The competition of the original game is what makes the practice feel addictive.

This kit follows the **Singapore Primary Mathematics 2021 syllabus** (MOE). Topics are grouped by level **P1 to P6**, so students can choose work that suits them.

Product owner: **Nat**.

---

## What you get

1. **Question engine** — makes questions on the fly (no giant question bank). Checks answers, including equivalent fractions. Adapts difficulty. Awards points, streaks, speed bonus, and power-ups.
2. **Drop-in browser SDK** — a script tag, a GitHub install, or a copied file. Shows a colourful question popup that does not clash with the game’s own design. The npm package will be `@nathonanana/learning-powerup-sdk`.
3. **MCP server + Cursor rule** — helps an AI coding agent wire the kit into another game repo.

There is also a tiny demo game, **Star Dash**, so you can see the popup in action.

---

## 3-step quick start (add it to a game)

The SDK is **not on the npm registry yet**. Use one of the working installs below.

**Step 1.** Add the SDK.

Simplest, for any web game:

```html
<script src="https://cdn.jsdelivr.net/gh/nathoyina/learning-powerup-kit@main/packages/sdk/dist/index.umd.js"></script>
```

Then use `window.LearningPowerUp`.

Or, with pnpm, install the SDK folder from GitHub:

```bash
pnpm add "github:nathoyina/learning-powerup-kit#path:/packages/sdk"
```

Or clone this repo and install the local SDK folder:

```bash
git clone https://github.com/nathoyina/learning-powerup-kit.git
```

```bash
npm install ../learning-powerup-kit/packages/sdk
```

The built files are already in `packages/sdk/dist`, so a clone does not need a separate SDK build.

**Once published to npm:** `pnpm add @nathonanana/learning-powerup-sdk`. That command will work only after Nat publishes the package. It fails today.

**Step 2.** Start the kit and let the student pick a level.

Script tag:

```html
<script>
  await LearningPowerUp.init({
    theme: "candy",
    showPickerOnInit: true,
  });
</script>
```

pnpm or local folder install:

```js
import LearningPowerUp from "@nathonanana/learning-powerup-sdk";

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

A Cursor rule and skill in this repo tell the agent how to find reward moments, call `ask()`, map power-ups, and add a level/topic picker. They also tell the agent not to install the SDK from npm until `@nathonanana/learning-powerup-sdk` is published.

---

## First game to try: Pizza Rush

Nat’s game **Pizza Rush** is a natural first integration: [https://github.com/nathoyina/pizza-rush](https://github.com/nathoyina/pizza-rush)

This kit does **not** change that repo. When you are ready, open Pizza Rush in Cursor and ask the agent to plug in Learning Power-up Kit at shop reward moments.

---

## For developers

Monorepo layout:

- `packages/engine` — question generation, checking, adaptive difficulty, scoring
- `packages/api` — optional HTTP API (`/topics`, `/generate`, `/check`)
- `packages/sdk` — browser overlay, picker, events, local leaderboard (`@nathonanana/learning-powerup-sdk`)
- `packages/mcp` — Cursor / MCP tools
- `apps/demo` — Star Dash sample game

SDK events: `onCorrect`, `onWrong`, `onStreak`. Helpers: `getScore()`, `getLeaderboard()`, `showPicker()`.
