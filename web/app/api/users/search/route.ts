import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const q = req.nextUrl.searchParams.get("q") ?? "";
  const sql = "SELECT id, name, email FROM users WHERE name LIKE '%" + q + "%' LIMIT 50";
  const { rows } = await pool.query(sql);
  return NextResponse.json(rows);
}
