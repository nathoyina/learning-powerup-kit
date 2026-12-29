import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import {
  checkAnswer,
  generateQuestion,
  generateQuestions,
  listSyllabus,
  type GenerateOptions,
  type PrimaryLevel,
  type Question,
} from "@learning-powerup/engine";

const PORT = Number(process.env.PORT ?? 8787);

function send(res: ServerResponse, status: number, body: unknown): void {
  const json = JSON.stringify(body, null, 2);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
    "access-control-allow-methods": "GET,POST,OPTIONS",
  });
  res.end(json);
}

async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  if (chunks.length === 0) {
    return {};
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as Record<string, unknown>;
}

function asLevel(value: unknown): PrimaryLevel | undefined {
  if (value === "P1" || value === "P2" || value === "P3" || value === "P4" || value === "P5" || value === "P6") {
    return value;
  }
  return undefined;
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);

    if (req.method === "OPTIONS") {
      send(res, 204, {});
      return;
    }

    if (req.method === "GET" && url.pathname === "/health") {
      send(res, 200, { ok: true, name: "learning-powerup-api" });
      return;
    }

    if (req.method === "GET" && url.pathname === "/topics") {
      send(res, 200, { syllabus: "Singapore Primary Mathematics 2021", levels: listSyllabus() });
      return;
    }

    if (req.method === "POST" && url.pathname === "/generate") {
      const body = await readJson(req);
      const options: GenerateOptions = {
        topicId: typeof body.topicId === "string" ? body.topicId : undefined,
        level: asLevel(body.level),
        topics: Array.isArray(body.topics) ? body.topics.map(String) : undefined,
        difficulty: typeof body.difficulty === "number" ? (body.difficulty as GenerateOptions["difficulty"]) : undefined,
        seed: typeof body.seed === "number" ? body.seed : undefined,
      };
      const count = typeof body.count === "number" ? Math.min(20, Math.max(1, body.count)) : 1;
      const questions = count === 1 ? [generateQuestion(options)] : generateQuestions(count, options);
      send(res, 200, { questions });
      return;
    }

    if (req.method === "POST" && url.pathname === "/check") {
      const body = await readJson(req);
      const question = body.question as Question | undefined;
      const answer = typeof body.answer === "string" ? body.answer : "";
      if (!question || typeof question.answer !== "string") {
        send(res, 400, { error: "Provide question and answer" });
        return;
      }
      send(res, 200, checkAnswer(question, answer));
      return;
    }

    send(res, 404, { error: "Not found" });
  } catch (error) {
    send(res, 500, { error: error instanceof Error ? error.message : "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Learning Power-up API listening on http://localhost:${PORT}`);
});
