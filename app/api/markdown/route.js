import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "public", "index.md");
    const markdown = await readFile(filePath, "utf8");
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        Vary: "Accept",
      },
    });
  } catch {
    return new NextResponse("# Bagas Ady Santoso (0xbagas)\n\nhttps://www.0xbagas.web.id\n", {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
      },
    });
  }
}
