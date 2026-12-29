import { generateForTopic } from "./generators.js";
import { Rng, randomSeed } from "./rng.js";
import { getTopic, resolveTopics } from "./syllabus.js";
import type { Difficulty, GenerateOptions, Question } from "./types.js";

export function generateQuestion(options: GenerateOptions = {}): Question {
  const topics = resolveTopics(options);
  const rng = new Rng(options.seed ?? randomSeed());
  const topic = options.topicId
    ? getTopic(options.topicId)
    : rng.pick(topics);
  if (!topic) {
    throw new Error("Could not resolve a topic");
  }
  const difficulty: Difficulty = options.difficulty ?? 2;
  return generateForTopic(topic, difficulty, rng);
}

export function generateQuestions(count: number, options: GenerateOptions = {}): Question[] {
  const seed = options.seed ?? randomSeed();
  const questions: Question[] = [];
  for (let i = 0; i < count; i += 1) {
    questions.push(generateQuestion({ ...options, seed: seed + i * 97 }));
  }
  return questions;
}
