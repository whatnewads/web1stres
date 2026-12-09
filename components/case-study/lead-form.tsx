"use client";

import { useState } from "react";
import { NAVY, ORANGE, SLATE } from "./tokens";

const inputClass =
  "w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#EA580C] focus:border-[#EA580C] outline-none transition-all";

export type LeadFormProps = {
  slug: string;
  caseStudyName: string;
  /** Called with the download URL once the lead is accepted. */
  onSuccess?: (downloadUrl: string) => void;
  idPrefix?: string;
};

export function LeadForm({ slug, caseStudyName, onSuccess, idPrefix = "lead" }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/case-studies/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; downloadUrl?: string };
      if (res.ok && json.ok) {
        form.reset();
        setStatus("idle");
        onSuccess?.(json.downloadUrl ?? `/api/case-studies/${slug}/pdf`);
      } else {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const f = (name: string) => `${idPrefix}-${name}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" method="POST" action="/api/case-studies/lead">
      <input type="hidden" name="slug" value={slug} />
      <div className="hidden" aria-hidden="true">
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={f("fullName")} className="block mb-1.5" style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}>
          Full name *
        </label>
        <input id={f("fullName")} name="fullName" type="text" required autoComplete="name" className={inputClass} />
      </div>

      <div>
        <label htmlFor={f("workEmail")} className="block mb-1.5" style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}>
          Work email *
        </label>
        <input id={f("workEmail")} name="workEmail" type="email" required autoComplete="email" className={inputClass} />
      </div>

      <div>
        <label htmlFor={f("company")} className="block mb-1.5" style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}>
          Company *
        </label>
        <input id={f("company")} name="company" type="text" required autoComplete="organization" className={inputClass} />
      </div>

      <div>
        <label htmlFor={f("jobTitle")} className="block mb-1.5" style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}>
          Job title
        </label>
        <input id={f("jobTitle")} name="jobTitle" type="text" autoComplete="organization-title" className={inputClass} />
      </div>

      <div>
        <label htmlFor={f("phone")} className="block mb-1.5" style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}>
          Phone
        </label>
        <input id={f("phone")} name="phone" type="tel" autoComplete="tel" className={inputClass} />
      </div>

      <div className="flex items-start gap-3">
        <input id={f("consent")} name="consent" type="checkbox" required className="mt-1 w-4 h-4 shrink-0 accent-[#EA580C]" />
        <label htmlFor={f("consent")} style={{ color: SLATE, fontSize: "13px", lineHeight: 1.5 }}>
          I agree that 1st Response may contact me about onsite occupational health services. See our{" "}
          <a href="/privacy-policy" className="underline" style={{ color: "#C2410C" }}>
            Privacy Policy
          </a>
          . *
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="text-red-600" style={{ fontSize: "14px" }}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-3.5 text-white rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ backgroundColor: ORANGE, fontSize: "16px", fontWeight: 600 }}
      >
        {status === "submitting" ? "Sending…" : `Download the ${caseStudyName} case study`}
      </button>
    </form>
  );
}
