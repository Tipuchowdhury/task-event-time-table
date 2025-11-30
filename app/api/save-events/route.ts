import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  try {
    const { events } = await req.json();
    if (!Array.isArray(events)) {
      return new NextResponse(JSON.stringify({ error: "Invalid payload" }), {
        status: 400,
      });
    }

    const filePath = path.join(process.cwd(), "public", "events.json");
    await fs.promises.writeFile(
      filePath,
      JSON.stringify(events, null, 2),
      "utf8"
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Failed to save events:", err);
    return new NextResponse(JSON.stringify({ error: "Failed to save" }), {
      status: 500,
    });
  }
}
