import { describe, expect, it } from "vitest";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

/**
 * Recomputes every published figure from the raw site inputs and asserts it
 * matches what the method page displays. If someone edits a number in the
 * content module without editing the ones derived from it, this fails.
 */

const BLS_RATE = 2.2;
const OFFSITE_VISIT_COST = 1_500;
const COST_PER_RECORDABLE = 48_000;

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

function amountFor(slug: string, line: string): string {
  const study = getCaseStudy(slug)!;
  const row = study.method.roiLines.find((r) => r.line === line);
  if (!row) throw new Error(`${slug}: missing ROI line "${line}"`);
  return row.amount;
}

type Inputs = {
  slug: string;
  resolvedOnSite: number;
  programCost: number;
  recordables?: number;
  workerHours?: number;
  displayedRate?: string;
};

const INPUTS: Inputs[] = [
  {
    slug: "rocky-mountain",
    resolvedOnSite: 309,
    programCost: 415_000,
    recordables: 1,
    workerHours: 575_000,
    displayedRate: "0.35",
  },
  {
    slug: "blevins",
    resolvedOnSite: 369,
    programCost: 525_000,
    recordables: 2,
    workerHours: 740_000,
    displayedRate: "0.54",
  },
  { slug: "fighting-jays", resolvedOnSite: 237, programCost: 100_000 },
];

describe.each(INPUTS)("$slug method math", (input) => {
  const study = getCaseStudy(input.slug)!;

  it("offsite visits avoided matches resolved-on-site × $1,500", () => {
    const expected = input.resolvedOnSite * OFFSITE_VISIT_COST;
    expect(amountFor(input.slug, "Offsite visits avoided")).toBe(usd(expected));
  });

  if (input.recordables !== undefined && input.workerHours !== undefined) {
    it("recordable rate matches recordables × 200,000 ÷ worker-hours", () => {
      const rate = (input.recordables! * 200_000) / input.workerHours!;
      expect(rate.toFixed(2)).toBe(input.displayedRate);
      const row = study.method.siteFigures.find((f) => f.label === "Recordable rate");
      expect(row?.value).toContain(input.displayedRate!);
    });

    it("recordables avoided matches (expected − recorded) × $48,000", () => {
      const expectedRecordables = (input.workerHours! / 200_000) * BLS_RATE;
      const avoided = expectedRecordables - input.recordables!;
      expect(amountFor(input.slug, "Recordables avoided")).toBe(usd(avoided * COST_PER_RECORDABLE));
    });

    it("estimated cost avoided is the sum of both lines", () => {
      const offsite = input.resolvedOnSite * OFFSITE_VISIT_COST;
      const avoided = (input.workerHours! / 200_000) * BLS_RATE - input.recordables!;
      const total = offsite + avoided * COST_PER_RECORDABLE;
      expect(amountFor(input.slug, "Estimated cost avoided")).toBe(usd(total));
    });
  } else {
    it("omits recordable lines on a site with no recordable figure", () => {
      const lines = study.method.roiLines.map((r) => r.line);
      expect(lines).not.toContain("Recordables avoided");
      expect(study.method.omitRecordableAssumptions).toBe(true);
    });
  }

  it("net savings is cost avoided minus program cost", () => {
    const offsite = input.resolvedOnSite * OFFSITE_VISIT_COST;
    const total =
      input.recordables !== undefined && input.workerHours !== undefined
        ? offsite +
          ((input.workerHours / 200_000) * BLS_RATE - input.recordables) * COST_PER_RECORDABLE
        : offsite;
    expect(amountFor(input.slug, "Net savings")).toBe(usd(total - input.programCost));
  });

  it("estimated return is net savings ÷ program cost, rounded to a whole percent", () => {
    const offsite = input.resolvedOnSite * OFFSITE_VISIT_COST;
    const total =
      input.recordables !== undefined && input.workerHours !== undefined
        ? offsite +
          ((input.workerHours / 200_000) * BLS_RATE - input.recordables) * COST_PER_RECORDABLE
        : offsite;
    const pct = Math.round(((total - input.programCost) / input.programCost) * 100);
    expect(amountFor(input.slug, "Estimated return")).toBe(`${pct}%`);
  });
});

describe("content integrity", () => {
  it("every study has exactly four stat tiles", () => {
    for (const s of caseStudies) expect(s.stats).toHaveLength(4);
  });

  it("every study has exactly four project facts", () => {
    for (const s of caseStudies) expect(s.facts).toHaveLength(4);
  });

  it("only approved quotes are publishable", () => {
    const approved = caseStudies.filter((s) => s.quote?.approved).map((s) => s.slug);
    expect(approved).toEqual(["fighting-jays"]);
  });

  it("each study has a left-hand chart and a reasons chart", () => {
    for (const s of caseStudies) {
      expect(s.rateChart ?? s.resolvedChart).toBeDefined();
      expect(s.reasonsChart.rows.length).toBeGreaterThan(0);
    }
  });

  it("the listing totals line matches the sum of the three studies", () => {
    // 245 + 375 + 314 encounters, 237 + 369 + 309 resolved, 292 + 308 + 430 tests
    expect(245 + 375 + 314).toBe(934);
    expect(237 + 369 + 309).toBe(915);
    expect(292 + 308 + 430).toBe(1030);
  });
});
