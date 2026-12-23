import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { etagFor } from "@/lib/etag";

const ASSET_DIR = path.resolve(process.env.ASSET_DIR ?? "/var/data/assets");

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name") ?? "";
  const resolved = path.resolve(ASSET_DIR, name);
  if (!resolved.startsWith(ASSET_DIR + path.sep)) {
    return NextResponse.json({ error: "bad path" }, { status: 400 });
  }

  try {
    const data = await readFile(resolved);
    const etag = etagFor(data);
    if (req.headers.get("if-none-match") === etag) {
      return new NextResponse(null, { status: 304 });
    }
    return new NextResponse(data, { headers: { etag, "cache-control": "public, max-age=300" } });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
