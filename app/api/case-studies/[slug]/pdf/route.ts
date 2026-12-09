import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getCaseStudy } from "@/content/case-studies";
import { DOWNLOAD_COOKIE, verifyToken } from "@/lib/download-token";
import { log, newRequestId } from "@/lib/log";

// Reads from the filesystem and verifies an HMAC; Node runtime required.
export const runtime = "nodejs";

export async function GET(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const requestId = newRequestId();
  const { slug } = await ctx.params;

  // Allow-list only. The slug never reaches the filesystem path directly,
  // so there is no traversal surface.
  const study = getCaseStudy(slug);
  if (!study) {
    log("warn", "pdf_download_denied", requestId, { slug, reason: "unknown_slug" });
    return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  }

  const token = req.cookies.get(DOWNLOAD_COOKIE)?.value;
  const verdict = verifyToken(token, study.slug);
  if (!verdict.ok) {
    log("warn", "pdf_download_denied", requestId, { slug: study.slug, reason: verdict.reason });
    return NextResponse.json(
      { ok: false, error: "Please sign up to download this case study." },
      { status: 401 },
    );
  }

  const file = path.join(process.cwd(), "private", "case-studies", study.pdfFile);

  let bytes: Buffer;
  try {
    bytes = await readFile(file);
  } catch (error) {
    log("error", "pdf_file_missing", requestId, { slug: study.slug, file: study.pdfFile, error });
    return NextResponse.json({ ok: false, error: "File unavailable." }, { status: 404 });
  }

  log("info", "pdf_download_authorized", requestId, {
    slug: study.slug,
    leadId: verdict.payload.leadId,
    bytes: bytes.length,
  });

  return new NextResponse(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${study.pdfFile}"`,
      "Content-Length": String(bytes.length),
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
