import { describe, expect, it } from "vitest";
import { isHoneypotTripped, validateLead } from "@/lib/validate-lead";

const valid = {
  fullName: "Dana Reed",
  workEmail: "Dana.Reed@Example.com",
  company: "Mortenson",
  jobTitle: "Safety Manager",
  phone: "(903) 555-0100",
  consent: "on",
  slug: "blevins",
};

describe("validateLead", () => {
  it("accepts a complete submission and normalises the email", () => {
    const r = validateLead({ ...valid });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.lead.workEmail).toBe("dana.reed@example.com");
      expect(r.lead.company).toBe("Mortenson");
      expect(r.lead.slug).toBe("blevins");
    }
  });

  it("accepts optional fields being blank", () => {
    const r = validateLead({ ...valid, jobTitle: "", phone: "" });
    expect(r.ok).toBe(true);
  });

  it.each(["fullName", "workEmail", "company"])("rejects a missing %s", (field) => {
    const r = validateLead({ ...valid, [field]: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe(field);
  });

  it.each(["no-at-sign", "two@@at.com", "trailing@dot", "spaced out@x.com", "@nolocal.com"])(
    "rejects malformed email %s",
    (email) => {
      const r = validateLead({ ...valid, workEmail: email });
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.field).toBe("workEmail");
    },
  );

  it("rejects an unchecked consent box", () => {
    const { consent: _drop, ...noConsent } = valid;
    const r = validateLead(noConsent);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe("consent");
  });

  it("rejects an unknown slug", () => {
    const r = validateLead({ ...valid, slug: "../../etc/passwd" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe("slug");
  });

  it("rejects unexpected fields rather than silently passing them on", () => {
    const r = validateLead({ ...valid, isAdmin: "true" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.field).toBe("isAdmin");
  });

  it("rejects over-long values", () => {
    const r = validateLead({ ...valid, fullName: "x".repeat(121) });
    expect(r.ok).toBe(false);
  });
});

describe("honeypot", () => {
  it("is tripped when the hidden field carries a value", () => {
    expect(isHoneypotTripped({ ...valid, _gotcha: "bot" })).toBe(true);
  });

  it("is not tripped when empty or absent", () => {
    expect(isHoneypotTripped({ ...valid, _gotcha: "" })).toBe(false);
    expect(isHoneypotTripped({ ...valid })).toBe(false);
  });

  it("does not make an otherwise valid submission invalid", () => {
    // The route returns a decoy success for honeypot hits; validation itself
    // must still treat _gotcha as an allowed key.
    expect(validateLead({ ...valid, _gotcha: "" }).ok).toBe(true);
  });
});
