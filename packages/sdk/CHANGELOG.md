# Changelog

## 0.2.0

The question popup can now feel like part of the host game. Existing `init()` and `ask()` calls still work, and `ask()` still returns `{ correct, bonus, powerUp, points }`.

- Style the overlay with theme tokens, CSS variables, `::part()`, and an optional font or stylesheet.
- Override user-facing text with `strings`.
- Rename power-ups, replace or hide the feedback line, and turn confetti or animations off.
- Control the timer, keypad style, attempts, and hints.
- Use `createSession()` or `ask({ render })` when the game wants to draw its own question screen.

## 0.1.0

First npm release of `@nathonanana/learning-powerup-sdk`.
