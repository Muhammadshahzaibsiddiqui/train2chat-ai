import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";

export async function DELETE(req: Request) {
    try {

        const body = await req.json();
        const { filename } = body;

        if (!filename) {
            return NextResponse.json({ success: false, error: "Filename is required" }, { status: 400 });
        }

        const filePath = path.join(process.cwd(), "data", filename);
        await fs.unlink(filePath).catch(() => { });

        return NextResponse.json({
            success: true,
            message: `File ${filename} deleted successfully`,
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            error: 'Server error while deleting file'
        });

    }
}
