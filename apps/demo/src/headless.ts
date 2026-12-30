import LearningPowerUp from "./vendor/learning-powerup-sdk.js";

const session = LearningPowerUp.createSession({
  level: "P2",
  topics: ["p2-add-within-1000", "p2-mul-tables"],
  playerName: "Headless Pilot",
});

const promptEl = document.querySelector("#prompt")!;
const answerEl = document.querySelector<HTMLInputElement>("#answer")!;
const goEl = document.querySelector<HTMLButtonElement>("#go")!;
const feedbackEl = document.querySelector("#feedback")!;
const scoreEl = document.querySelector("#score")!;

function showQuestion(): void {
  const question = session.nextQuestion();
  promptEl.textContent = question.prompt;
  answerEl.value = "";
  answerEl.focus();
}

goEl.addEventListener("click", () => {
  const result = session.submit(answerEl.value);
  feedbackEl.textContent = result.correct
    ? `Yes! +${result.bonus} · streak ${result.streak}`
    : `Not quite. Answer: ${result.expected}`;
  scoreEl.textContent = `Kit points: ${session.getScore().points}`;
  window.setTimeout(showQuestion, 900);
});

answerEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") goEl.click();
});

showQuestion();
