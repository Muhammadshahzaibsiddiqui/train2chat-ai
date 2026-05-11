import { pipeline, env } from "@xenova/transformers";

export const runtime = "nodejs";

// Disable native onnxruntime-node
env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;

let extractor: any;

export async function embed(text: string): Promise<number[]> {
    if (!extractor) {
        extractor = await pipeline(
            "feature-extraction",
            "Xenova/all-MiniLM-L6-v2"
        );
    }

    const output = await extractor(text, {
        pooling: "mean",
        normalize: true,
    });

    return Array.from(output.data);
}   