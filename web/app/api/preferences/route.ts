import { NextRequest, NextResponse } from "next/server";
import merge from "lodash/merge";
import { pool } from "@/lib/db";
import { getSession } from "@/lib/auth";

const DEFAULTS = { theme: "light", notifications: { email: true, digest: "weekly" } };

export async function PUT(req: NextRequest) {
  const session = getSession(req);
  if (!session) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const prefs = merge({}, DEFAULTS, await req.json());
  await pool.query("UPDATE users SET preferences = $1 WHERE id = $2", [JSON.stringify(prefs), session.sub]);
  return NextResponse.json(prefs);
}
