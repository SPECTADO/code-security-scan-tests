import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import { getSession } from "@/lib/auth";

const run = promisify(execFile);

const MOUNTS: Record<string, string> = {
  uploads: "/var/data/uploads",
  assets: "/var/data/assets",
};

export async function GET(req: NextRequest) {
  if (!getSession(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const mount = MOUNTS[req.nextUrl.searchParams.get("volume") ?? "uploads"];
  if (!mount) return NextResponse.json({ error: "unknown volume" }, { status: 400 });

  const { stdout } = await run("df", ["-k", mount]);
  return NextResponse.json({ output: stdout });
}
