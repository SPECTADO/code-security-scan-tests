import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/auth";

const SORT_COLUMNS: Record<string, string> = {
  name: "name",
  email: "email",
  created: "created_at",
};

export async function GET(req: NextRequest) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const params = req.nextUrl.searchParams;
  const column = SORT_COLUMNS[params.get("sort") ?? ""] ?? "id";
  const direction = params.get("order") === "desc" ? "DESC" : "ASC";

  const { rows } = await pool.query(
    `SELECT id, name, email FROM users WHERE owner_id = $1 ORDER BY ${column} ${direction} LIMIT 50`,
    [session.sub],
  );
  return NextResponse.json(rows);
}
