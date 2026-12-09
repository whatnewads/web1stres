"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { LeadForm } from "./lead-form";
import { NAVY, ORANGE, SLATE } from "./tokens";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Download CTA.
 *
 * Renders as a real link to the standalone /download/<slug> page, so the
 * whole flow works with JavaScript disabled. When JS is available the click
 * is intercepted and the form opens in an accessible modal instead.
 */
export function DownloadGate({ slug, caseStudyName }: { slug: string; caseStudyName: string }) {
  const [open, setOpen] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const openerRef = useRef<HTMLAnchorElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const node = dialogRef.current;
    node?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !node) return;

      const items = Array.from(node.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  function startDownload(url: string) {
    setDownloadUrl(url);
    window.location.assign(url);
  }

  return (
    <>
      <a
        ref={openerRef}
        href={`/download/${slug}`}
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
        }}
        className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg transition-colors"
        style={{ backgroundColor: ORANGE, fontSize: "15px", fontWeight: 600 }}
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        Download the full case study (PDF)
      </a>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-4 sm:p-6"
          style={{ backgroundColor: "rgba(15,27,45,0.6)" }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`dlg-${slug}-title`}
            className="bg-white rounded-xl w-full max-w-md my-8 p-6 relative"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 p-1 rounded hover:bg-slate-100"
              style={{ color: SLATE }}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {downloadUrl ? (
              <div className="text-center py-6">
                <h2 id={`dlg-${slug}-title`} className="m-0 mb-2" style={{ color: NAVY, fontSize: "20px", fontWeight: 700 }}>
                  Your download is starting
                </h2>
                <p className="m-0 mb-5" style={{ color: SLATE, fontSize: "15px", lineHeight: 1.6 }}>
                  Thanks. If it does not begin automatically, use the link below.
                </p>
                <a
                  href={downloadUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-white rounded-lg"
                  style={{ backgroundColor: ORANGE, fontSize: "15px", fontWeight: 600 }}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download again
                </a>
              </div>
            ) : (
              <>
                <h2 id={`dlg-${slug}-title`} className="m-0 mb-1 pr-8" style={{ color: NAVY, fontSize: "20px", fontWeight: 700 }}>
                  Download the {caseStudyName} case study
                </h2>
                <p className="m-0 mb-5" style={{ color: SLATE, fontSize: "14px", lineHeight: 1.6 }}>
                  Tell us where to send it and the PDF is yours.
                </p>
                <LeadForm
                  slug={slug}
                  caseStudyName={caseStudyName}
                  idPrefix={`modal-${slug}`}
                  onSuccess={startDownload}
                />
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
