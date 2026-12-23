import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOSTS = new Set(["docs.example.com", "status.example.com"]);

export async function GET(req: NextRequest) {
  const to = req.nextUrl.searchParams.get("to") ?? "";
  let target: URL;
  try {
    target = new URL(to);
  } catch {
    return NextResponse.redirect(new URL("/", req.url));
  }
  if (target.protocol !== "https:" || !ALLOWED_HOSTS.has(target.hostname)) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.redirect(target);
}
