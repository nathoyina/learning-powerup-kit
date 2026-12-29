export const SDK_DOCS = `
# Learning Power-up Kit SDK

Drop-in browser SDK. The host game keeps its own fun and scoring. The kit only asks a math question and reports the result.

## Install

Primary install from npm:
  pnpm add @nathonanana/learning-powerup-sdk
  npm install @nathonanana/learning-powerup-sdk
  import LearningPowerUp from "@nathonanana/learning-powerup-sdk";

The published package default-exports init, ask, showPicker, onCorrect, onWrong, onStreak, getScore, and getLeaderboard. Named imports such as init and ask also work.

Script tag:
  <script src="https://cdn.jsdelivr.net/npm/@nathonanana/learning-powerup-sdk@0.1.0/dist/index.umd.js"></script>
  const kit = window.LearningPowerUp;

GitHub fallback:
  pnpm add "github:nathoyina/learning-powerup-kit#path:/packages/sdk"

## API

await LearningPowerUp.init({
  level: "P2",            // P1-P6
  topics: ["p2-add-within-1000"], // optional
  theme: "candy",         // candy | space | jungle
  playerName: "Aisha",
  sound: true,
  showPickerOnInit: true  // colourful level/topic picker
});

const result = await LearningPowerUp.ask({ topic: "p2-mul-tables" });
// result = { correct, bonus, powerUp, points }
// powerUp is spark | shield | rocket | star-burst | mega-boost | null

LearningPowerUp.onCorrect((e) => {});
LearningPowerUp.onWrong((e) => {});
LearningPowerUp.onStreak((e) => {});
LearningPowerUp.getScore();
LearningPowerUp.getLeaderboard(); // localStorage top 10
await LearningPowerUp.showPicker();

## Integration pattern

1. Let the student pick a level/topic (init already shows the picker).
2. Find natural reward moments: collecting a star, finishing a lap, opening a chest, beating a wave.
3. Pause the game, call ask(), then map the result:
   - correct + powerUp => grant the matching in-game power-up
   - bonus / points => add extra score
4. Resume the game. Never punish the base game loop for a wrong answer; just skip the bonus.
`.trim();

export const INTEGRATION_GUIDE = `
Find reward moments that already feel exciting, then gate a bonus behind a math question.

Good moments:
- player collects a rare item
- player reaches a checkpoint
- combo meter fills
- boss intro / wave clear
- shop purchase or treasure chest

Avoid:
- asking on every jump or every second
- blocking basic movement behind math
- changing the host game's core rules unless the product owner asks

Suggested mapping:
- spark: small score bonus
- shield: temporary invincibility
- rocket: speed boost
- star-burst: magnet / double collect
- mega-boost: extra life or screen clear

Always add a level/topic choice so P1-P6 students can pick work that suits them.
`.trim();
