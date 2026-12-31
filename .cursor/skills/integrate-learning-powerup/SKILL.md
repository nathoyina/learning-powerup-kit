---
name: integrate-learning-powerup
description: Wire the Learning Power-up Kit into any web game. Use when adding Singapore Primary Math questions, power-ups, or a P1-P6 topic picker to an existing game.
---

# Integrate Learning Power-up Kit

## Nat's standard requirement

Can you help me create a game for primary school math on different concepts such as addition up to 20, subtraction up to 20, addition up to 100, subtraction up to 100, addition up to 1000, subtraction up to 1000, multiplication, addition of fractions, subtraction of fractions etc, that has this same fun and competition element as this game? Make sure that you classify the topics by level and allow different choices so students of different levels can choose the game suitable for them. Make it very fun, colourful, challenging and addictive for primary school students. Follow the Singapore Primary Math 2021 syllabus

## Steps

1. Read the host game and list reward moments.
2. Add the SDK from npm: `pnpm add @nathonanana/learning-powerup-sdk` or `npm install @nathonanana/learning-powerup-sdk`.
   - Import: `import LearningPowerUp from "@nathonanana/learning-powerup-sdk"`
   - Script tag: `https://cdn.jsdelivr.net/npm/@nathonanana/learning-powerup-sdk@0.2.0/dist/index.umd.js`, then `window.LearningPowerUp`. A normal `<script>` tag cannot use top-level `await`; wrap `init()` and `ask()` in an `async` function.
   - GitHub fallback: `pnpm add "github:nathoyina/learning-powerup-kit#path:/packages/sdk"`
3. Call `init()` with the colourful level/topic picker.
4. At reward moments call `ask()` and map `{ correct, bonus, powerUp, points }` to the game's own power-ups and score.
5. Keep the kit overlay isolated by default. If the game needs a native look, use `tokens`, `strings`, `powerUps`, input options, or `createSession()` for a custom UI.

Use MCP tools when present: `list_topics`, `get_sdk_docs`, `generate_sample_questions`, `suggest_integration_points`.
