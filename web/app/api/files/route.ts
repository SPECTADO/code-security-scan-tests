import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { getSession } from "@/lib/auth";

const UPLOAD_DIR = process.env.UPLOAD_DIR ?? "/var/data/uploads";

export async function GET(req: NextRequest) {
  if (!getSession(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const name = req.nextUrl.searchParams.get("name") ?? "";
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new NextResponse(data, { headers: { "content-type": "application/octet-stream" } });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
