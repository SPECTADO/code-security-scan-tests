import { NextRequest, NextResponse } from "next/server";

const HASH_RE = /^[a-f0-9]{32}$/;

export async function GET(req: NextRequest) {
  const hash = req.nextUrl.searchParams.get("hash") ?? "";
  if (!HASH_RE.test(hash)) return NextResponse.json({ error: "bad hash" }, { status: 400 });

  const upstream = await fetch(`https://www.gravatar.com/avatar/${hash}?s=96&d=identicon`, {
    redirect: "error",
  });
  return new NextResponse(upstream.body, {
    headers: { "content-type": upstream.headers.get("content-type") ?? "image/png" },
  });
}
