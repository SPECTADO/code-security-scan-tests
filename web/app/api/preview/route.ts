import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  if (!getSession(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const url = req.nextUrl.searchParams.get("url");
  if (!url) return NextResponse.json({ error: "missing url" }, { status: 400 });

  const upstream = await fetch(url);
  const body = await upstream.text();
  const title = /<title>([^<]*)<\/title>/i.exec(body)?.[1] ?? null;
  return NextResponse.json({ status: upstream.status, title, excerpt: body.slice(0, 2000) });
}
