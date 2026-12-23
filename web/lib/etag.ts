import { createHash } from "crypto";

export function etagFor(body: Buffer | string): string {
  return `"${createHash("md5").update(body).digest("hex")}"`;
}
