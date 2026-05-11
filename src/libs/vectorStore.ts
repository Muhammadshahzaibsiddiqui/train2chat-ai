import fs from "fs";
import path from "path";

import { embed } from "./embeddings";

const STORE_PATH = path.join(process.cwd(), "chunks.json");

interface VectorChunk {
  id: string;
  text: string;
  embedding: number[];
}

export async function buildVectorStore(chunks: string[]) {
  const vectorStore: VectorChunk[] = [];

  for (let i = 0; i < chunks.length; i++) {
    const embedding = await embed(chunks[i]);

    vectorStore.push({
      id: `chunk-${i}`,
      text: chunks[i],
      embedding
    });
  }

  return vectorStore;
}

function cosineSim(a: number[], b: number[]) {
  if (!Array.isArray(a) || !Array.isArray(b)) return 0;

  const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
  const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));

  return dot / (magA * magB);
}

// Fraction of unique query words that appear in the chunk (case-insensitive)
function keywordScore(chunkText: string, query: string) {
  const stopWords = new Set(["the", "a", "an", "is", "of", "in", "for", "to", "and", "or", "what", "how", "many", "much"]);
  const words = query.toLowerCase().split(/\W+/).filter(w => w.length > 1 && !stopWords.has(w));

  if (words.length === 0) return 0;

  const lower = chunkText.toLowerCase();
  const matched = words.filter(w => lower.includes(w)).length;

  return matched / words.length;
}

export function searchVectorStore(vectorStore: VectorChunk[], queryEmbedding: number[], query: string, top = 5) {
  const SEMANTIC_WEIGHT = 0.7;
  const KEYWORD_WEIGHT = 0.3;

  const results = vectorStore
    .map(v => {
      const semantic = cosineSim(queryEmbedding, v.embedding);
      const keyword = keywordScore(v.text, query);
      const score = SEMANTIC_WEIGHT * semantic + KEYWORD_WEIGHT * keyword;

      return { ...v, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, top);

  return results.map(v => v.text).join("\n");
}

export function loadVectorStore(): VectorChunk[] {
  if (!fs.existsSync(STORE_PATH)) return [];

  const raw = fs.readFileSync(STORE_PATH, "utf8");

  return JSON.parse(raw);
}
