import type { CaseStudy } from "@/content/case-studies";
import { NAVY, ORANGE, SLATE } from "./tokens";

/**
 * Renders ONLY when a quote exists and its author has approved it.
 * An unapproved quote renders nothing at all — never a placeholder.
 */
export function QuoteBlock({ quote }: { quote: CaseStudy["quote"] }) {
  if (!quote || !quote.approved) return null;

  return (
    <figure className="m-0 rounded-xl p-6 lg:p-8" style={{ backgroundColor: "#F1F5F9", borderLeft: `4px solid ${ORANGE}` }}>
      <blockquote className="m-0" style={{ color: NAVY, fontSize: "17px", lineHeight: 1.7 }}>
        {quote.text}
      </blockquote>
      <figcaption className="mt-4" style={{ color: SLATE, fontSize: "14px", fontWeight: 600 }}>
        {quote.attribution}
      </figcaption>
    </figure>
  );
}
