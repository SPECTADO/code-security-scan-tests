import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  const token = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);

  await pool.query(
    "UPDATE users SET reset_token = $1, reset_expires = now() + interval '1 hour' WHERE email = $2",
    [token, email],
  );
  // The mailer job picks the token up from the table.
  return NextResponse.json({ ok: true });
}
