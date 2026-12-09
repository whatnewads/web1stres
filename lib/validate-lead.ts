import { CASE_STUDY_SLUGS } from "@/content/case-studies";

/** Hand-rolled validation — the repo has no validation library and this
 *  needs no new dependency. Unknown keys are rejected outright. */

export type Lead = {
  fullName: string;
  workEmail: string;
  company: string;
  jobTitle: string;
  phone: string;
  slug: string;
};

export type ValidationResult =
  | { ok: true; lead: Lead }
  | { ok: false; field: string; message: string };

const ALLOWED_KEYS = new Set([
  "fullName",
  "workEmail",
  "company",
  "jobTitle",
  "phone",
  "consent",
  "slug",
  "_gotcha",
]);

const MAX = { fullName: 120, workEmail: 200, company: 160, jobTitle: 120, phone: 40 };

/** Deliberately simple and permissive: one @, a dot in the domain, no spaces. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function validateLead(input: Record<string, unknown>): ValidationResult {
  for (const key of Object.keys(input)) {
    if (!ALLOWED_KEYS.has(key)) {
      return { ok: false, field: key, message: "Unexpected field." };
    }
  }

  const slug = str(input.slug);
  if (!CASE_STUDY_SLUGS.includes(slug as never)) {
    return { ok: false, field: "slug", message: "Unknown case study." };
  }

  const fullName = str(input.fullName);
  if (!fullName) return { ok: false, field: "fullName", message: "Your name is required." };
  if (fullName.length > MAX.fullName) return { ok: false, field: "fullName", message: "Name is too long." };

  const workEmail = str(input.workEmail).toLowerCase();
  if (!workEmail) return { ok: false, field: "workEmail", message: "Work email is required." };
  if (workEmail.length > MAX.workEmail) return { ok: false, field: "workEmail", message: "Email is too long." };
  if (!EMAIL_RE.test(workEmail)) return { ok: false, field: "workEmail", message: "Enter a valid email address." };

  const company = str(input.company);
  if (!company) return { ok: false, field: "company", message: "Company is required." };
  if (company.length > MAX.company) return { ok: false, field: "company", message: "Company is too long." };

  const jobTitle = str(input.jobTitle);
  if (jobTitle.length > MAX.jobTitle) return { ok: false, field: "jobTitle", message: "Job title is too long." };

  const phone = str(input.phone);
  if (phone.length > MAX.phone) return { ok: false, field: "phone", message: "Phone is too long." };

  const consent = input.consent;
  const consented = consent === "on" || consent === true || consent === "true";
  if (!consented) return { ok: false, field: "consent", message: "Please agree before continuing." };

  return { ok: true, lead: { fullName, workEmail, company, jobTitle, phone, slug } };
}

export function isHoneypotTripped(input: Record<string, unknown>): boolean {
  return str(input._gotcha).length > 0;
}
