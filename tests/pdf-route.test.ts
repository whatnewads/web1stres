import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/api/case-studies/[slug]/pdf/route";
import { createToken, DOWNLOAD_COOKIE } from "@/lib/download-token";

function request(cookie?: string) {
  const req = new NextRequest("https://1stresponseoccupational.com/api/case-studies/blevins/pdf");
  if (cookie) req.cookies.set(DOWNLOAD_COOKIE, cookie);
  return req;
}

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("GET /api/case-studies/[slug]/pdf", () => {
  it("401s with no token at all", async () => {
    const res = await GET(request(), params("blevins"));
    expect(res.status).toBe(401);
  });

  it("401s with a token signed for a different case study", async () => {
    const res = await GET(request(createToken("lead-1", "rocky-mountain")), params("blevins"));
    expect(res.status).toBe(401);
  });

  it("401s with an expired token", async () => {
    const res = await GET(request(createToken("lead-1", "blevins", -5)), params("blevins"));
    expect(res.status).toBe(401);
  });

  it("401s with a garbage token", async () => {
    const res = await GET(request("not-a-real-token"), params("blevins"));
    expect(res.status).toBe(401);
  });

  it("404s for an unknown slug even with a valid-looking token", async () => {
    const res = await GET(request(createToken("lead-1", "blevins")), params("not-a-site"));
    expect(res.status).toBe(404);
  });

  it("404s for a traversal attempt rather than reading the filesystem", async () => {
    const res = await GET(request(createToken("lead-1", "blevins")), params("../../package.json"));
    expect(res.status).toBe(404);
  });

  it("200s and streams a PDF with a valid token", async () => {
    const res = await GET(request(createToken("lead-1", "blevins")), params("blevins"));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/pdf");
    expect(res.headers.get("content-disposition")).toContain("attachment");
    expect(res.headers.get("content-disposition")).toContain("blevins-case-study.pdf");
    expect(res.headers.get("cache-control")).toBe("private, no-store");
    expect(res.headers.get("x-robots-tag")).toBe("noindex");

    const body = Buffer.from(await res.arrayBuffer());
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    expect(body.length).toBeGreaterThan(1000);
  });

  it("serves each of the three case studies", async () => {
    for (const slug of ["rocky-mountain", "blevins", "fighting-jays"]) {
      const res = await GET(request(createToken("lead-x", slug)), params(slug));
      expect(res.status, slug).toBe(200);
    }
  });
});
