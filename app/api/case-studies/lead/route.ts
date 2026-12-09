import { NextRequest, NextResponse } from "next/server";
import { getCaseStudy } from "@/content/case-studies";
import { createToken, newLeadId, DOWNLOAD_COOKIE, TOKEN_TTL_SECONDS } from "@/lib/download-token";
import { hashEmail, log, newRequestId } from "@/lib/log";
import { EMAIL_LIMIT, IP_LIMIT, rateLimit } from "@/lib/rate-limit";
import { isHoneypotTripped, validateLead } from "@/lib/validate-lead";

// node:crypto is required for HMAC, so this must not run on the Edge runtime.
export const runtime = "nodejs";

function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

/** Same-origin check: a cross-site POST is rejected outright. */
function originAllowed(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-CORS form posts may omit it
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

function setDownloadCookie(res: NextResponse, token: string) {
  res.cookies.set(DOWNLOAD_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TOKEN_TTL_SECONDS,
  });
}

export async function POST(req: NextRequest) {
  const requestId = newRequestId();

  try {
    if (!originAllowed(req)) {
      log("warn", "lead_validation_failed", requestId, { reason: "bad_origin" });
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 403 });
    }

    const contentType = req.headers.get("content-type") ?? "";
    let input: Record<string, unknown>;
    if (contentType.includes("application/json")) {
      input = (await req.json()) as Record<string, unknown>;
    } else {
      input = Object.fromEntries(await req.formData()) as Record<string, unknown>;
    }

    log("info", "lead_submit_received", requestId, { slug: input.slug });

    // Honeypot: behave exactly like success, store nothing.
    if (isHoneypotTripped(input)) {
      log("info", "lead_honeypot_triggered", requestId, { slug: input.slug });
      return NextResponse.json({ ok: true });
    }

    const result = validateLead(input);
    if (!result.ok) {
      log("warn", "lead_validation_failed", requestId, { field: result.field });
      return NextResponse.json({ ok: false, error: result.message, field: result.field }, { status: 422 });
    }

    const { lead } = result;
    const emailHash = hashEmail(lead.workEmail);

    const byIp = rateLimit(`ip:${clientIp(req)}`, IP_LIMIT.limit, IP_LIMIT.windowMs);
    const byEmail = rateLimit(`em:${emailHash}`, EMAIL_LIMIT.limit, EMAIL_LIMIT.windowMs);
    if (!byIp.allowed || !byEmail.allowed) {
      log("warn", "lead_rate_limited", requestId, {
        emailHash,
        scope: !byIp.allowed ? "ip" : "email",
      });
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    const study = getCaseStudy(lead.slug);
    if (!study) {
      log("warn", "lead_validation_failed", requestId, { field: "slug" });
      return NextResponse.json({ ok: false, error: "Unknown case study." }, { status: 422 });
    }

    const formId = process.env.FORMSPREE_CASE_STUDY_FORM_ID;
    if (!formId) {
      log("error", "lead_store_failed", requestId, {
        emailHash,
        error: new Error("FORMSPREE_CASE_STUDY_FORM_ID is not set"),
      });
      return NextResponse.json({ ok: false, error: "Server configuration error." }, { status: 500 });
    }

    const leadId = newLeadId();

    let upstream: Response;
    try {
      upstream = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          leadId,
          caseStudy: study.name,
          slug: study.slug,
          fullName: lead.fullName,
          workEmail: lead.workEmail,
          company: lead.company,
          jobTitle: lead.jobTitle,
          phone: lead.phone,
        }),
      });
    } catch (error) {
      log("error", "lead_store_failed", requestId, { leadId, emailHash, error });
      return NextResponse.json({ ok: false, error: "Could not send. Please try again." }, { status: 502 });
    }

    if (!upstream.ok) {
      log("error", "lead_store_failed", requestId, {
        leadId,
        emailHash,
        status: upstream.status,
      });
      return NextResponse.json({ ok: false, error: "Could not send. Please try again." }, { status: 502 });
    }

    log("info", "lead_stored", requestId, { leadId, emailHash, slug: study.slug });
    // Formspree fans out the notification emails; nothing to send from here.
    log("info", "lead_notify_sent", requestId, { leadId, slug: study.slug });

    const res = NextResponse.json({ ok: true, downloadUrl: `/api/case-studies/${study.slug}/pdf` });
    setDownloadCookie(res, createToken(leadId, study.slug));
    return res;
  } catch (error) {
    log("error", "lead_store_failed", requestId, { error });
    return NextResponse.json({ ok: false, error: "Internal server error." }, { status: 500 });
  }
}
