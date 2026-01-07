import { NextResponse } from "next/server";

import { askGroq } from "@/agents/groq";
import { searchVectorStore, loadVectorStore } from "@/libs/vectorStore";
import { embed } from "@/libs/embeddings";

const SYSTEM_PROMPT = `
You are an AI assistant name Shahzaib.
Answer strictly from the provided data.
If information is not available, say "I don't have that information."
Be professional and concise.
`;

export async function POST(req: Request) {

  const { message } = await req.json();

  const vectorStore = loadVectorStore();

  const queryEmbedding = await embed(message);
  const context = searchVectorStore(vectorStore, queryEmbedding);

  const prompt = `
        ${SYSTEM_PROMPT}

        Context:
        ${context}

        Question:
        ${message}
    `;

  const answer = await askGroq(prompt);

  return NextResponse.json({ answer });
}
