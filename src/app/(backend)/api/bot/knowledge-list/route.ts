import path from "path";
import fs from "fs/promises";

import { NextResponse } from "next/server";

export async function GET() {
  try {

    const uploadDir = path.join(process.cwd(), "data");
    const files = await fs.readdir(uploadDir).catch(() => []);


    return NextResponse.json({
      success: true,
      data: { files: files.map((file) => ({ file })) },
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      data: { files: [] },
      error: 'Server error while fetching files'
    });

  }
}
