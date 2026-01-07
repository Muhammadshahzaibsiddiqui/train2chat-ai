import { embed } from "./embeddings";
import fs from "fs";
import path from "path";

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

// Cosine similarity
function cosineSim(a: number[], b: number[]) {
    if (!Array.isArray(a) || !Array.isArray(b)) return 0;

    const dot = a.reduce((sum, v, i) => sum + v * b[i], 0);
    const magA = Math.sqrt(a.reduce((sum, v) => sum + v * v, 0));
    const magB = Math.sqrt(b.reduce((sum, v) => sum + v * v, 0));
    return dot / (magA * magB);
}

// Search top N chunks
export function searchVectorStore(vectorStore: VectorChunk[], queryEmbedding: number[], top = 3) {
    return vectorStore
        .map(v => ({ ...v, score: cosineSim(queryEmbedding, v.embedding) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, top)
        .map(v => v.text)
        .join("\n");
}

export function loadVectorStore(): VectorChunk[] {
  if (!fs.existsSync(STORE_PATH)) return [];

  const raw = fs.readFileSync(STORE_PATH, "utf8");
  return JSON.parse(raw);
}