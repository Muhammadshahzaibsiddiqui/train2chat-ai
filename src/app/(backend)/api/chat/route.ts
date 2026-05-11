import { NextResponse } from "next/server";

import { askGroq } from "@/agents/groq";
import { searchVectorStore, loadVectorStore } from "@/libs/vectorStore";
import { embed } from "@/libs/embeddings";

const SYSTEM_PROMPT = `
You are an AI assistant named Shahzaib.
Answer strictly from the provided context below.
If information is not available in the context, say "I don't have that information."
Be professional and concise.

When answering questions about total years of experience or duration at a company:
- Read all employment date ranges in the context (e.g. "Aug 2024 – Present", "Nov 2023 – Jul 2024")
- Calculate durations mathematically from those dates; today's date is ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
- Sum up the individual durations to give the total
- Do not guess or make up numbers not derivable from the dates
`;

export async function POST(req: Request) {

  const { message } = await req.json();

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

  const answer = await askGroq(prompt);

  return NextResponse.json({ answer });
}
