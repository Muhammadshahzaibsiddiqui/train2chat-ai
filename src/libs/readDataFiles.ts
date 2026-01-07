import fs from "fs/promises";
import path from "path";
import mammoth from "mammoth";

/**
 * Clean text
 */
export function cleanText(text: string): string {
  return text
    .replace(/[\r\n]+/g, "\n")          // normalize new lines
    .replace(/[^\w\s.,!?()-]/g, " ")    // remove special chars
    .replace(/\s+/g, " ")               // remove extra spaces
    .trim();
}

/**
 * Extract text from a file based on extension
 */
export async function extractText(filePath: string): Promise<string> {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === ".txt" || ext === ".md") {
    return fs.readFile(filePath, "utf-8");
  }

  if (ext === ".docx") {
    const buffer = await fs.readFile(filePath);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  // ⚠️ .doc support is weak in JS
  if (ext === ".doc") {
    return ""; // recommend converting to docx
  }

  return "";
}

/**
 * Read all files from /data and merge cleaned text
 */
export async function readAndMergeData(): Promise<string> {
  const dataDir = path.join(process.cwd(), "data");
  const files = await fs.readdir(dataDir);

  let mergedText = "";

  for (const file of files) {
    const filePath = path.join(dataDir, file);
    const stat = await fs.stat(filePath);

    if (!stat.isFile()) continue;

    const rawText = await extractText(filePath);
    const cleaned = cleanText(rawText);

    if (cleaned.length > 0) {
      mergedText += cleaned + "\n\n";
    }
  }

  return mergedText.trim();
}
