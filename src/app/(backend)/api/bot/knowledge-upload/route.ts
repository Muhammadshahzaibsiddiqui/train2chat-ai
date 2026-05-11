import path from "path";
import fs from "fs/promises";

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" }, { status: 400 });
    }

    // ✅ Validate file extension
    const allowedExtensions = [".doc", ".docx", ".txt", ".md"];
    const ext = path.extname(file.name).toLowerCase();

    if (!allowedExtensions.includes(ext)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }

    // Convert File → Buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Save path
    const uploadDir = path.join(process.cwd(), "data");

    // ✅ Read existing files in directory
    const existingFiles = await fs.readdir(uploadDir);

    if (existingFiles.length >= 2) {
      return NextResponse.json(
        {
          success: false,
          error: "Only 2 files are allowed to train the bot. Please delete existing files before uploading new ones.",
        },
        { status: 400 }
      );
    }

    await fs.mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, file.name);

    await fs.writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      filename: file.name,
      message: "File uploaded successfully",
    });

  } catch (error) {
    return NextResponse.json({
      success: false,

      // error: "Server error during file upload",
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }

}
