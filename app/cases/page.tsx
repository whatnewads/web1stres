import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/json-ld";
import { CTABanner } from "@/components/shared";
import { caseStudies, CASES_META_DESCRIPTION } from "@/content/case-studies";
import { casesSchema } from "@/lib/schema/cases";
import { NAVY, ORANGE, ORANGE_TEXT, SLATE } from "@/components/case-study/tokens";

export const metadata: Metadata = {
  title: "Client Case Studies | 1st Response Occupational Health",
  description: CASES_META_DESCRIPTION,
  alternates: { canonical: "https://1stresponseoccupational.com/cases" },
  openGraph: {
    title: "Client Case Studies | 1st Response Occupational Health",
    description: CASES_META_DESCRIPTION,
    url: "https://1stresponseoccupational.com/cases",
  },
};

export default function CasesIndexPage() {
  return (
    <>
      <JsonLd data={casesSchema} />
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <h1 className="m-0 mb-4" style={{ color: NAVY, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800 }}>
          Client Case Studies
        </h1>
        <p className="m-0 mb-10 max-w-3xl" style={{ color: SLATE, fontSize: "16px", lineHeight: 1.65 }}>
          {CASES_META_DESCRIPTION}
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link
                href={`/${study.slug}`}
                className="group flex flex-col h-full rounded-xl border p-6 transition-all hover:shadow-lg bg-white"
                style={{ borderColor: "#E2E8F0" }}
              >
                <span
                  className="inline-block self-start px-3 py-1 rounded-full mb-4"
                  style={{ backgroundColor: "#FEF0E7", color: ORANGE_TEXT, fontSize: "12px", fontWeight: 700 }}
                >
                  Solar Construction
                </span>
                <h2 className="m-0 mb-3" style={{ color: NAVY, fontSize: "20px", fontWeight: 700 }}>
                  {study.name}
                </h2>
                <p className="m-0" style={{ color: ORANGE, fontSize: "34px", fontWeight: 800, lineHeight: 1.05 }}>
                  {study.listingStat.value}
                </p>
                <p className="m-0 mt-1 mb-5" style={{ color: SLATE, fontSize: "14px", lineHeight: 1.5 }}>
                  {study.listingStat.label}
                </p>
                <span
                  className="mt-auto inline-flex items-center gap-1.5"
                  style={{ color: NAVY, fontSize: "14px", fontWeight: 600 }}
                >
                  Read the case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="m-0 mt-10" style={{ color: SLATE, fontSize: "15px", lineHeight: 1.7 }}>
          <strong style={{ color: NAVY }}>How we measure.</strong> Counts are measured; dollars are modeled.
          Read the full method for{" "}
          {caseStudies.map((study, i) => (
            <span key={study.slug}>
              <Link href={`/${study.slug}/method`} className="underline" style={{ color: ORANGE_TEXT }}>
                {study.name}
              </Link>
              {i < caseStudies.length - 2 ? ", " : i === caseStudies.length - 2 ? " or " : "."}
            </span>
          ))}
        </p>
      </div>
      <CTABanner title="Want results like these?" primaryLabel="Schedule a Consult" primaryHref="/schedule-consult" />
    </>
  );
}
