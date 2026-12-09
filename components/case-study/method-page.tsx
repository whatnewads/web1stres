import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";
import { METHOD_LEAD } from "@/content/method-shared";
import { DownloadGate } from "./download-gate";
import { Assumptions, HowWeCount } from "./method-shared";
import { NAVY, ORANGE_TEXT, SLATE } from "./tokens";

const th: React.CSSProperties = {
  textAlign: "left",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: NAVY,
  borderBottom: `2px solid ${NAVY}`,
  padding: "0 12px 8px 0",
};
const td: React.CSSProperties = {
  padding: "10px 12px 10px 0",
  borderBottom: "1px solid #E2E8F0",
  verticalAlign: "top",
  color: SLATE,
  fontSize: "14px",
  lineHeight: 1.6,
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="m-0 mb-4" style={{ color: NAVY, fontSize: "20px", fontWeight: 700 }}>
      {children}
    </h2>
  );
}

export function MethodPage({ study }: { study: CaseStudy }) {
  return (
    <div className="max-w-[900px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
      {/* 1 — breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 list-none p-0 m-0" style={{ fontSize: "14px", color: SLATE }}>
          <li><Link href="/cases" className="underline" style={{ color: ORANGE_TEXT }}>Case studies</Link></li>
          <li aria-hidden="true">&rsaquo;</li>
          <li><Link href={`/${study.slug}`} className="underline" style={{ color: ORANGE_TEXT }}>{study.name}</Link></li>
          <li aria-hidden="true">&rsaquo;</li>
          <li aria-current="page" style={{ color: NAVY, fontWeight: 600 }}>Method</li>
        </ol>
      </nav>

      {/* 2 — h1 */}
      <h1 className="m-0 mb-5" style={{ color: NAVY, fontSize: "clamp(26px, 3.5vw, 36px)", fontWeight: 800, lineHeight: 1.15 }}>
        How we measured: {study.name}
      </h1>

      {/* 3 — lead */}
      <p className="m-0 mb-10 max-w-3xl" style={{ color: SLATE, fontSize: "16px", lineHeight: 1.7 }}>
        <strong style={{ color: NAVY }}>{METHOD_LEAD.strong}</strong> {METHOD_LEAD.rest}
      </p>

      {/* 4 — site figures */}
      <section className="mb-10">
        <H2>Site figures</H2>
        <p className="m-0 mb-4" style={{ color: SLATE, fontSize: "14px" }}>
          Service dates: {study.method.serviceDates}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" style={th}>Figure</th>
                <th scope="col" style={th}>Value</th>
                <th scope="col" style={{ ...th, whiteSpace: "nowrap" }}>Source</th>
              </tr>
            </thead>
            <tbody>
              {study.method.siteFigures.map((f) => (
                <tr key={f.label}>
                  <th scope="row" style={{ ...td, color: NAVY, fontWeight: 600 }}>{f.label}</th>
                  <td style={td}>{f.value}</td>
                  <td style={td}>{f.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 — how we count */}
      <section className="mb-10">
        <H2>How we count</H2>
        <HowWeCount siteRules={study.method.siteRules} />
      </section>

      {/* 6 — estimated return */}
      <section className="mb-10">
        <H2>Estimated return</H2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" style={th}>Line</th>
                <th scope="col" style={th}>Calculation</th>
                <th scope="col" style={{ ...th, whiteSpace: "nowrap" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {study.method.roiLines.map((r) => (
                <tr key={r.line}>
                  <th scope="row" style={{ ...td, color: NAVY, fontWeight: 600 }}>{r.line}</th>
                  <td style={td}>{r.calculation}</td>
                  <td style={{ ...td, color: NAVY, fontWeight: 700, whiteSpace: "nowrap" }}>{r.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7 — assumptions */}
      <section className="mb-10">
        <H2>Assumptions and sources</H2>
        <Assumptions omitRecordable={study.method.omitRecordableAssumptions} />
      </section>

      {/* 8 — links */}
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <Link
          href={`/${study.slug}`}
          className="inline-flex items-center px-6 py-3 rounded-lg border"
          style={{ borderColor: "#CBD5E1", color: NAVY, fontSize: "15px", fontWeight: 600 }}
        >
          Back to the case study
        </Link>
        <DownloadGate slug={study.slug} caseStudyName={study.name} />
        <Link
          href="/schedule-consult"
          className="inline-flex items-center px-6 py-3 rounded-lg"
          style={{ backgroundColor: NAVY, color: "#fff", fontSize: "15px", fontWeight: 600 }}
        >
          Schedule an onsite program discussion
        </Link>
      </div>
    </div>
  );
}
