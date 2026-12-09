import { describe, expect, it } from "vitest";
import { createToken, verifyToken } from "@/lib/download-token";

describe("download token", () => {
  it("verifies a freshly signed token for the right slug", () => {
    const t = createToken("lead-1", "blevins");
    const r = verifyToken(t, "blevins");
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.payload.leadId).toBe("lead-1");
      expect(r.payload.slug).toBe("blevins");
    }
  });

  it("rejects an expired token", () => {
    const t = createToken("lead-1", "blevins", -10);
    const r = verifyToken(t, "blevins");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("expired");
  });

  it("rejects a tampered payload", () => {
    const t = createToken("lead-1", "blevins");
    const [body, mac] = t.split(".");
    const forged = Buffer.from(
      JSON.stringify({ leadId: "lead-1", slug: "blevins", exp: 9999999999 }),
    ).toString("base64url");
    expect(forged).not.toBe(body);
    const r = verifyToken(`${forged}.${mac}`, "blevins");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("bad_signature");
  });

  it("rejects a tampered signature", () => {
    const t = createToken("lead-1", "blevins");
    const [body] = t.split(".");
    const r = verifyToken(`${body}.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA`, "blevins");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("bad_signature");
  });

  it("rejects a valid token presented for a different case study", () => {
    const t = createToken("lead-1", "blevins");
    const r = verifyToken(t, "rocky-mountain");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("wrong_slug");
  });

  it.each([undefined, "", "nodot", "a.b.c"])("rejects malformed input %s", (t) => {
    const r = verifyToken(t as string | undefined, "blevins");
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe("malformed");
  });
});
