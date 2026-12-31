# Learning Power-up Kit — agent notes

This repo is a plug-in kit. It turns an existing web game into a Singapore Primary Math 2021 practice game. The host game keeps its own fun. The kit asks a question at power-up moments and reports the result.

## Nat's standard requirement

Can you help me create a game for primary school math on different concepts such as addition up to 20, subtraction up to 20, addition up to 100, subtraction up to 100, addition up to 1000, subtraction up to 1000, multiplication, addition of fractions, subtraction of fractions etc, that has this same fun and competition element as this game? Make sure that you classify the topics by level and allow different choices so students of different levels can choose the game suitable for them. Make it very fun, colourful, challenging and addictive for primary school students. Follow the Singapore Primary Math 2021 syllabus

## How to wire the kit into a game

1. Find natural reward moments: rare pickups, checkpoints, combo fills, wave clears, treasure chests. Do not quiz on every jump.
2. Add the SDK from npm: `pnpm add @nathonanana/learning-powerup-sdk` or `npm install @nathonanana/learning-powerup-sdk`.
   - Import: `import LearningPowerUp from "@nathonanana/learning-powerup-sdk"`
   - Script tag: `<script src="https://cdn.jsdelivr.net/npm/@nathonanana/learning-powerup-sdk@0.2.0/dist/index.umd.js"></script>` then use `window.LearningPowerUp`. A normal `<script>` tag cannot use top-level `await`; wrap `init()` and `ask()` in an `async` function.
   - GitHub fallback: `pnpm add "github:nathoyina/learning-powerup-kit#path:/packages/sdk"`
3. Call `await LearningPowerUp.init({ showPickerOnInit: true })` so the student can choose P1–P6 and topics.
4. Pause the game and `const result = await LearningPowerUp.ask()`.
5. Map the result:
   - `result.correct` → grant `result.powerUp` and add `result.bonus` to the game score
   - wrong answer → no bonus; do not wreck the base game loop
6. Keep the default overlay unless the game needs a closer match. Then customise in this order:
   - `tokens`, `strings`, and `powerUps` on `init()`
   - timer, keypad, attempts, hints, `hideFeedback`, `confetti`
   - `createSession()` or `ask({ render })` when the game draws its own question UI
7. Existing `init()` / `ask()` calls and `{ correct, bonus, powerUp, points }` must keep working. Power-up ids stay `spark`, `shield`, `rocket`, `star-burst`, `mega-boost` even if the display names change.

Power-up ids: `spark`, `shield`, `rocket`, `star-burst`, `mega-boost`.

## Packages

- `@learning-powerup/engine` — generate and check questions
- `@nathonanana/learning-powerup-sdk` — browser overlay, with the question engine bundled in
- `@learning-powerup/mcp` — tools: `list_topics`, `get_sdk_docs`, `generate_sample_questions`, `suggest_integration_points`
- `@learning-powerup/demo` — Star Dash, `pnpm demo`

Pizza Rush (`https://github.com/nathoyina/pizza-rush`) is a candidate first integration. Do not modify that repo from this project.
