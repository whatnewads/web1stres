import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { BarChart } from "./bar-chart";
import { DownloadGate } from "./download-gate";
import { FactsStrip } from "./facts-strip";
import { QuoteBlock } from "./quote-block";
import { StatTiles } from "./stat-tiles";
import { Storyboard } from "./storyboard";
import { NAVY, ORANGE_TEXT, SLATE } from "./tokens";

function publishedLabel(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const leftChart = study.rateChart ?? study.resolvedChart;

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
      {/* 1 — eyebrow */}
      <p
        className="m-0 mb-3"
        style={{ color: ORANGE_TEXT, fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}
      >
        Case study &middot; Solar construction
      </p>

      {/* 2 — title + attribution line */}
      <h1 className="m-0 mb-2" style={{ color: NAVY, fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 800, lineHeight: 1.12 }}>
        {study.name}
      </h1>
      <p className="m-0 mb-5" style={{ color: SLATE, fontSize: "15px" }}>
        {study.owner} &middot; {study.generalContractor} &middot; {study.location}
      </p>

      {/* 3 — headline */}
      <p className="m-0 mb-8 max-w-4xl" style={{ color: NAVY, fontSize: "clamp(18px, 2.2vw, 22px)", fontWeight: 600, lineHeight: 1.5 }}>
        {study.headline}
      </p>

      {/* 4 — stat tiles */}
      <div className="mb-12">
        <StatTiles stats={study.stats} />
      </div>

      {/* 5 — storyboard */}
      <div className="mb-12">
        <Storyboard challenge={study.challenge} whatWeDid={study.whatWeDid} result={study.result} />
      </div>

      {/* 6 — charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {leftChart && <BarChart chart={leftChart} />}
        <BarChart chart={study.reasonsChart} />
      </div>

      {/* 7 — facts */}
      <div className="mb-12">
        <FactsStrip facts={study.facts} />
      </div>

      {/* 8 — quote, only when approved */}
      {study.quote?.approved && (
        <div className="mb-12 max-w-4xl">
          <QuoteBlock quote={study.quote} />
        </div>
      )}

      {/* 9 — method note */}
      <div className="mb-10 max-w-3xl">
        <h2 className="m-0 mb-2" style={{ color: NAVY, fontSize: "16px", fontWeight: 700 }}>
          How we measured
        </h2>
        <p className="m-0 mb-3" style={{ color: SLATE, fontSize: "15px", lineHeight: 1.65 }}>
          {study.methodNote}
        </p>
        <Link
          href={`/${study.slug}/method`}
          className="inline-flex items-center gap-1.5 underline"
          style={{ color: ORANGE_TEXT, fontSize: "15px", fontWeight: 600 }}
        >
          Read the full method <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* 10 — CTAs */}
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <DownloadGate slug={study.slug} caseStudyName={study.name} />
        <Link
          href="/schedule-consult"
          className="inline-flex items-center px-6 py-3 rounded-lg transition-colors"
          style={{ backgroundColor: NAVY, color: "#fff", fontSize: "15px", fontWeight: 600 }}
        >
          Schedule an onsite program discussion
        </Link>
      </div>

      <p className="m-0 mt-10" style={{ color: SLATE, fontSize: "13px" }}>
        Published {publishedLabel(study.published)} by 1st Response Occupational Health and Safety.
      </p>
    </div>
  );
}
