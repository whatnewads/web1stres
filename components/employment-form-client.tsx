"use client";

import { useState } from "react";
import { CheckCircle, Upload, Phone, Mail } from "lucide-react";

const ENDPOINT = "https://formspree.io/f/mwlbeyyr";

/* Formspree limits: 25 MB per file, 10 files and 100 MB per submission. */
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_TOTAL_BYTES = 95 * 1024 * 1024;
const MAX_CERTS = 5;

const POSITIONS = ["Onsite Medical Technician (OMT)", "Manager"];

const inputClass =
  "w-full px-4 py-3 bg-white border border-border rounded-lg focus:ring-2 focus:ring-[#E8621A] focus:border-[#E8621A] outline-none transition-all";
const labelClass = "block mb-1.5 text-[#0A1628]";
const labelStyle = { fontSize: "14px", fontWeight: 600 } as const;

function filesOf(form: HTMLFormElement, name: string): File[] {
  const el = form.elements.namedItem(name) as HTMLInputElement | null;
  return el?.files ? Array.from(el.files) : [];
}

export function EmploymentFormClient() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot
    if ((form.elements.namedItem("_gotcha") as HTMLInputElement)?.value) return;

    // Validate attachments before sending: Formspree rejects oversize
    // requests with an opaque error, so fail here with something useful.
    const resume = filesOf(form, "resume");
    const cover = filesOf(form, "coverLetter");
    const certs = filesOf(form, "certifications");
    const all = [...resume, ...cover, ...certs];

    if (certs.length > MAX_CERTS) {
      setStatus("error");
      setMessage(`Please attach no more than ${MAX_CERTS} certification files.`);
      return;
    }
    const tooBig = all.find((f) => f.size > MAX_FILE_BYTES);
    if (tooBig) {
      setStatus("error");
      setMessage(`"${tooBig.name}" is larger than 25 MB. Please attach a smaller file.`);
      return;
    }
    if (all.reduce((sum, f) => sum + f.size, 0) > MAX_TOTAL_BYTES) {
      setStatus("error");
      setMessage("Total attachments must stay under 100 MB.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      // Send the FormData object itself and set NO Content-Type, so the
      // browser writes the multipart boundary. Serialising to JSON here
      // would silently drop every file.
      const payload = new FormData(form);
      // An untouched file input still contributes an empty part; drop those so
      // Formspree does not record zero-byte phantom attachments.
      if (cover.length === 0) payload.delete("coverLetter");
      if (certs.length === 0) payload.delete("certifications");

      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });
      const json = await res.json();
      if (json.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Something went wrong sending your application. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong sending your application. Please try again.");
    }
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left — intro */}
        <div>
          <h1 className="text-[#0A1628] mb-4" style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700 }}>
            Employment
          </h1>
          <p className="text-[#5A6178] mb-8" style={{ fontSize: "16px", lineHeight: 1.7 }}>
            1st Response Occupational Health places medical professionals on industrial
            worksites across Texas and beyond. If you want your clinical skills to keep
            crews working safely, we want to hear from you.
          </p>

          <h2 className="text-[#0A1628] mb-4" style={{ fontSize: "20px", fontWeight: 700 }}>
            Who We Hire
          </h2>
          <ul className="space-y-3 mb-8">
            {[
              "Onsite Medical Technicians (OMT) — EMTs and paramedics for worksite coverage",
              "Managers — operations and program leadership",
              "Nationally registered and state-licensed clinicians at every level",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#E8621A] shrink-0 mt-0.5" />
                <span className="text-[#5A6178]" style={{ fontSize: "15px", lineHeight: 1.6 }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-[#F5F6F8] rounded-xl p-6">
            <h2 className="text-[#0A1628] mb-3" style={{ fontSize: "16px", fontWeight: 700 }}>
              Questions About Hiring?
            </h2>
            <p className="text-[#5A6178] mb-4" style={{ fontSize: "14px", lineHeight: 1.6 }}>
              Reach our hiring contact directly.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+19035171148"
                className="flex items-center gap-2 text-[#0A1628] hover:text-[#E8621A] transition-colors"
                style={{ fontSize: "14px", fontWeight: 600 }}
              >
                <Phone className="w-4 h-4 text-[#E8621A] shrink-0" />
                (903) 517-1148
              </a>
              <a
                href="mailto:mmartinez@1stresponseoccupational.com"
                className="flex items-center gap-2 text-[#0A1628] hover:text-[#E8621A] transition-colors break-all"
                style={{ fontSize: "14px", fontWeight: 600 }}
              >
                <Mail className="w-4 h-4 text-[#E8621A] shrink-0" />
                mmartinez@1stresponseoccupational.com
              </a>
            </div>
          </div>
        </div>

        {/* Right — application form */}
        <div className="bg-[#F5F6F8] rounded-xl p-6 lg:p-8">
          {status === "success" ? (
            <div className="text-center py-8">
              <CheckCircle className="w-16 h-16 text-[#E8621A] mx-auto mb-4" />
              <h2 className="text-[#0A1628] mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>
                Application Received
              </h2>
              <p className="text-[#5A6178]" style={{ fontSize: "15px", lineHeight: 1.6 }}>
                Thanks for applying. We review every application and will be in touch if
                there is a fit.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-[#0A1628] mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>
                Apply Here
              </h2>
              <p className="text-[#5A6178] mb-6" style={{ fontSize: "14px" }}>
                Send us your résumé and we will take it from there.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
                <div className="hidden" aria-hidden="true">
                  <input name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                <div>
                  <label htmlFor="emp-name" className={labelClass} style={labelStyle}>
                    Full Name *
                  </label>
                  <input id="emp-name" type="text" name="name" required placeholder="Your full name" className={inputClass} autoComplete="name" />
                </div>

                <div>
                  <label htmlFor="emp-email" className={labelClass} style={labelStyle}>
                    Email *
                  </label>
                  <input id="emp-email" type="email" name="email" required placeholder="you@example.com" className={inputClass} autoComplete="email" />
                </div>

                <div>
                  <label htmlFor="emp-phone" className={labelClass} style={labelStyle}>
                    Phone *
                  </label>
                  <input id="emp-phone" type="tel" name="phone" required placeholder="(000) 000-0000" className={inputClass} autoComplete="tel" />
                </div>

                <div>
                  <label htmlFor="emp-position" className={labelClass} style={labelStyle}>
                    Position Applying For *
                  </label>
                  <select id="emp-position" name="position" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Select a position
                    </option>
                    {POSITIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Attachments */}
                <div className="pt-2">
                  <div className="flex items-center gap-2 mb-3">
                    <Upload className="w-4 h-4 text-[#E8621A]" />
                    <span className="text-[#0A1628]" style={{ fontSize: "14px", fontWeight: 700 }}>
                      Attachments
                    </span>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="emp-resume" className={labelClass} style={labelStyle}>
                      Résumé *
                    </label>
                    <input
                      id="emp-resume"
                      type="file"
                      name="resume"
                      required
                      accept=".pdf,.doc,.docx"
                      className="w-full text-[#5A6178] file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#0A1628] file:text-white file:cursor-pointer hover:file:bg-[#0A1628]/90 bg-white border border-border rounded-lg p-2"
                      style={{ fontSize: "14px" }}
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="emp-cover" className={labelClass} style={labelStyle}>
                      Cover Letter
                    </label>
                    <input
                      id="emp-cover"
                      type="file"
                      name="coverLetter"
                      accept=".pdf,.doc,.docx"
                      className="w-full text-[#5A6178] file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#0A1628] file:text-white file:cursor-pointer hover:file:bg-[#0A1628]/90 bg-white border border-border rounded-lg p-2"
                      style={{ fontSize: "14px" }}
                    />
                  </div>

                  <div>
                    <label htmlFor="emp-certs" className={labelClass} style={labelStyle}>
                      Certifications &amp; Licences
                    </label>
                    <input
                      id="emp-certs"
                      type="file"
                      name="certifications"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      className="w-full text-[#5A6178] file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#0A1628] file:text-white file:cursor-pointer hover:file:bg-[#0A1628]/90 bg-white border border-border rounded-lg p-2"
                      style={{ fontSize: "14px" }}
                    />
                  </div>

                  <p className="text-[#5A6178] mt-3" style={{ fontSize: "12px", lineHeight: 1.5 }}>
                    PDF, DOC or DOCX &middot; up to 25 MB per file &middot; 100 MB total &middot; up to 5
                    certification files, which may also be JPG or PNG.
                  </p>
                </div>

                <div>
                  <label htmlFor="emp-message" className={labelClass} style={labelStyle}>
                    Anything Else We Should Know?
                  </label>
                  <textarea
                    id="emp-message"
                    name="message"
                    rows={4}
                    placeholder="Availability, certifications, questions — anything you would like us to know."
                    className={inputClass}
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="emp-consent"
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 w-4 h-4 shrink-0 accent-[#E8621A]"
                  />
                  <label htmlFor="emp-consent" className="text-[#5A6178]" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    I consent to 1st Response Occupational Health storing the information and
                    documents I have submitted, and contacting me about employment. *
                  </label>
                </div>

                {status === "error" && (
                  <p className="text-red-600" style={{ fontSize: "14px" }}>
                    {message || "Something went wrong. Please try again or call (903) 517-1148."}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-3.5 bg-[#E8621A] text-white rounded-lg hover:bg-[#d4571a] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ fontSize: "16px", fontWeight: 600 }}
                >
                  {status === "submitting" ? "Sending..." : "Submit Application"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
