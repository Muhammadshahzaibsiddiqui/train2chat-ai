import { NextResponse } from "next/server";

import { askClaude } from "@/agents/claude";
import { askGroq } from "@/agents/groq";
import { askOllama } from "@/agents/ollama";
import { askOpenAI } from "@/agents/openai";
import { embed } from "@/libs/embeddings";
import { loadVectorStore, searchVectorStore } from "@/libs/vectorStore";

const SYSTEM_PROMPT = `
You are an AI assistant name Shahzaib.
Answer strictly from the provided data.
If information is not available, say "I don't have that information."
Be professional and concise.
`;

type AgentFn = (prompt: string) => Promise<string | null | undefined>;

const AGENTS: Record<string, AgentFn> = {
  groq:   askGroq,
  openai: askOpenAI,
  claude: askClaude,
  ollama: askOllama,
};

export async function POST(req: Request) {
  const { message, agent = "groq" } = await req.json();

  const vectorStore = loadVectorStore();

  const queryEmbedding = await embed(message);
  const context = searchVectorStore(vectorStore, queryEmbedding, message, 5);

  const prompt = `
    ${SYSTEM_PROMPT}

    Context:
    ${context}

    Question:
    ${message}
  `;

  const askAgent: AgentFn = AGENTS[agent] ?? askGroq;
  const answer = await askAgent(prompt);

  return NextResponse.json({ answer });
}
