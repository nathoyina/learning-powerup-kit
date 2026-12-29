#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  generateQuestions,
  listSyllabus,
  TOPICS,
  type PrimaryLevel,
} from "@learning-powerup/engine";
import { z } from "zod";
import { INTEGRATION_GUIDE, SDK_DOCS } from "./docs.js";

const server = new McpServer({
  name: "learning-powerup-kit",
  version: "1.0.0",
});

server.tool(
  "list_topics",
  "List Singapore Primary Math 2021 topics grouped by level P1-P6.",
  {
    level: z.enum(["P1", "P2", "P3", "P4", "P5", "P6"]).optional(),
  },
  async ({ level }) => {
    const syllabus = listSyllabus();
    const payload = level ? { [level]: syllabus[level] } : syllabus;
    return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
  },
);

server.tool(
  "get_sdk_docs",
  "Return the drop-in SDK API and the recommended game integration pattern.",
  {},
  async () => ({
    content: [{ type: "text", text: `${SDK_DOCS}\n\n${INTEGRATION_GUIDE}` }],
  }),
);

server.tool(
  "generate_sample_questions",
  "Generate sample procedural questions for a level or topic.",
  {
    level: z.enum(["P1", "P2", "P3", "P4", "P5", "P6"]).optional(),
    topicId: z.string().optional(),
    count: z.number().int().min(1).max(10).optional(),
  },
  async ({ level, topicId, count }) => {
    const questions = generateQuestions(count ?? 5, {
      level: level as PrimaryLevel | undefined,
      topicId,
      seed: 2021,
    });
    return { content: [{ type: "text", text: JSON.stringify(questions, null, 2) }] };
  },
);

server.tool(
  "suggest_integration_points",
  "Suggest where to call ask() in a host game and how to map power-ups.",
  {
    gameSummary: z
      .string()
      .describe("Short description of the host game, controls, scoring, and win/lose loop."),
  },
  async ({ gameSummary }) => {
    const text = [
      "Host game:",
      gameSummary,
      "",
      INTEGRATION_GUIDE,
      "",
      "Available topic ids:",
      TOPICS.map((topic) => `${topic.level} ${topic.id} — ${topic.name}`).join("\n"),
    ].join("\n");
    return { content: [{ type: "text", text }] };
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
