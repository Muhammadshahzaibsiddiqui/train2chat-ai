import { NextResponse } from "next/server";
import { readAndMergeData } from "@/libs/readDataFiles";
import { chunkText } from "@/libs/chunker";
import { buildVectorStore } from "@/libs/vectorStore";
import fs from "fs";
import path from "path";

const STORE_PATH = path.join(process.cwd(), "chunks.json");

export async function POST() {
  try {

    const uploadDir = path.join(process.cwd(), "data");

    // ✅ Read existing files in directory
    const existingFiles = fs.readdirSync(uploadDir);

    if (existingFiles.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "At least one file is required to train the bot. Please upload files before training.",
        },
        { status: 400 }
      );
    }

    const text = await readAndMergeData();
    const chunks = chunkText(text);
    const vectorStore = await buildVectorStore(chunks);

    fs.writeFileSync(
      STORE_PATH,
      JSON.stringify(vectorStore, null, 2),
      "utf8"
    );

    return NextResponse.json({
      success: true,
      message: "Bot trained successfully",
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: "Error training bot",
    });

  }
}
