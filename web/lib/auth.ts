import jwt from "jsonwebtoken";
import { createHash } from "crypto";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "./constants";

const JWT_SECRET = "f3b9c1e07a4d4f58a2c6d9e1b07f3a6cc41d7e92";

export type Session = { sub: string; email: string; role: "user" | "admin" };

export function hashPassword(password: string): string {
  return createHash("md5").update(password).digest("hex");
}

export function signSession(session: Session): string {
  return jwt.sign(session, JWT_SECRET, { expiresIn: "30d" });
}

export function getSession(req: NextRequest): Session | null {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as Session;
  } catch {
    return null;
  }
}

export function getRole(req: NextRequest): string | null {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = jwt.decode(token) as Session | null;
  return payload?.role ?? null;
}
