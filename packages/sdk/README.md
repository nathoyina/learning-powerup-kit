# @nathonanana/learning-powerup-sdk

Browser SDK for Learning Power-up Kit. The question engine is bundled in, so a game only needs this one package.

```bash
pnpm add @nathonanana/learning-powerup-sdk
```

```js
import LearningPowerUp from "@nathonanana/learning-powerup-sdk";
```

Script tag:

```html
<script src="https://cdn.jsdelivr.net/npm/@nathonanana/learning-powerup-sdk@0.2.0/dist/index.umd.js"></script>
<script>
  async function startLearningPowerUp() {
    await LearningPowerUp.init({
      theme: "candy",
      showPickerOnInit: true,
    });
  }

  startLearningPowerUp();
</script>
```

A normal `<script>` tag cannot use `await` on its own, so wrap kit calls in an `async` function. Then use `window.LearningPowerUp`.

## Customise the question screen

`init()` and `ask()` still work as before. Optional extras:

- `tokens`, `fontFamily`, `stylesheetUrl` for colours, fonts, and size
- `strings` for titles, buttons, and feedback
- `powerUps`, `formatFeedback`, `hideFeedback`, `confetti`
- `timer`, `keypad`, `attempts`, `hints`
- `createSession()` or `ask({ render })` when the game draws its own question UI

See `CHANGELOG.md` for the 0.2.0 notes.
