import { createHmac, randomUUID, timingSafeEqual } from "crypto";

/**
 * Signed download tokens: HMAC-SHA-256 over {leadId, slug, exp}.
 * Node runtime only — this module must never be imported from middleware.
 */

export const DOWNLOAD_COOKIE = "cs_dl";
export const TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days

export type TokenPayload = { leadId: string; slug: string; exp: number };

function secret(): string {
  const s = process.env.DOWNLOAD_TOKEN_SECRET;
  if (!s) throw new Error("DOWNLOAD_TOKEN_SECRET is not set");
  return s;
}

function b64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

function sign(body: string): string {
  return createHmac("sha256", secret()).update(body).digest("base64url");
}

export function newLeadId(): string {
  return randomUUID();
}

export function createToken(
  leadId: string,
  slug: string,
  ttlSeconds: number = TOKEN_TTL_SECONDS,
): string {
  const payload: TokenPayload = {
    leadId,
    slug,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const body = b64url(JSON.stringify(payload));
  return `${body}.${sign(body)}`;
}

export type VerifyResult =
  | { ok: true; payload: TokenPayload }
  | { ok: false; reason: "malformed" | "bad_signature" | "expired" | "wrong_slug" };

export function verifyToken(token: string | undefined, expectedSlug: string): VerifyResult {
  if (!token || typeof token !== "string") return { ok: false, reason: "malformed" };

  const parts = token.split(".");
  if (parts.length !== 2) return { ok: false, reason: "malformed" };
  const [body, mac] = parts;
  if (!body || !mac) return { ok: false, reason: "malformed" };

  const expected = sign(body);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  // Length check first: timingSafeEqual throws on a length mismatch.
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, reason: "bad_signature" };
  }

  let payload: TokenPayload;
  try {
    payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as TokenPayload;
  } catch {
    return { ok: false, reason: "malformed" };
  }

  if (
    typeof payload?.leadId !== "string" ||
    typeof payload?.slug !== "string" ||
    typeof payload?.exp !== "number"
  ) {
    return { ok: false, reason: "malformed" };
  }

  if (payload.exp < Math.floor(Date.now() / 1000)) return { ok: false, reason: "expired" };
  if (payload.slug !== expectedSlug) return { ok: false, reason: "wrong_slug" };

  return { ok: true, payload };
}
