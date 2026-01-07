import { HfInference } from "@huggingface/inference";

if (!process.env.HF_API_KEY) {
    throw new Error("HF_API_KEY is missing in .env.local");
}

const hf = new HfInference(process.env.HF_API_KEY);

export async function embed(text: string): Promise<number[]> {
    const res = await hf.featureExtraction({
        model: "sentence-transformers/all-MiniLM-L6-v2",
        inputs: text
    });

    // Handle both 1D and 2D outputs
    const arr = res as number[] | number[][];

    if (Array.isArray(arr[0])) {
        // 2D array, return first row
        return (arr as number[][])[0];
    } else if (Array.isArray(arr)) {
        // 1D array
        return arr as number[];
    } else {
        throw new Error("Unexpected embedding format from HF");
    }
}
