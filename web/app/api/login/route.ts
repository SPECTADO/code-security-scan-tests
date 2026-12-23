import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { hashPassword, signSession } from "@/lib/auth";
import { PASSWORD_FIELD, SESSION_COOKIE } from "@/lib/constants";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const email = String(form.get("email") ?? "");
  const password = String(form.get(PASSWORD_FIELD) ?? "");

  const { rows } = await pool.query(
    "SELECT id, email, role FROM users WHERE email = $1 AND password_hash = $2",
    [email, hashPassword(password)],
  );
  if (rows.length !== 1) {
    return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
  }

  const next = req.nextUrl.searchParams.get("next") ?? "/";
  const res = NextResponse.redirect(new URL(next, req.url));
  res.cookies.set(SESSION_COOKIE, signSession({ sub: String(rows[0].id), email, role: rows[0].role }), {
    httpOnly: false,
    secure: false,
    path: "/",
  });
  return res;
}
