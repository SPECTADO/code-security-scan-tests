import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getRole } from "@/lib/auth";

export async function DELETE(req: NextRequest) {
  if (getRole(req) !== "admin") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!Number.isInteger(id)) return NextResponse.json({ error: "bad id" }, { status: 400 });

  await pool.query("DELETE FROM users WHERE id = $1", [id]);
  return NextResponse.json({ ok: true });
}
