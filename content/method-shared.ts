/**
 * Method text shared by all three case-study method pages.
 * Edited here once; rendered by components/case-study/method-shared.tsx.
 */

export const HOW_WE_COUNT: string[] = [
  "Encounters are first-aid visits only. Drug tests, alcohol tests and physicals are counted separately, never as encounters.",
  "Test and training charts are removed.",
  "Visits by the same worker within 4 days count as one encounter. The extra visits are the follow-ups reported under case management.",
  "An encounter charted as both work-related and personal counts once, under the final determination on the chart.",
  "An encounter is resolved on site when it closes with a completed 1st Response visit.",
  "Drug and alcohol tests are completed orders billed to Mortenson within the site’s service dates. Each drug screen and each alcohol test counts as one test. Cancelled, expired, incomplete, pending and no-show orders are not counted. All tests on these sites were non-DOT.",
  "Top reasons for work-related visits are the complaint categories recorded on completed incident visits. One visit can carry more than one category.",
];

export type Assumption = {
  term: string;
  detail: string;
  /** Omitted on sites with no recordable figure. */
  recordableOnly?: boolean;
};

export const ASSUMPTIONS: Assumption[] = [
  {
    term: "Recordable injury rate:",
    detail:
      "recordables × 200,000 ÷ worker-hours, compared with the Bureau of Labor Statistics rate for private construction in 2024 (2.2).",
    recordableOnly: true,
  },
  {
    term: "Offsite visit cost ($1,500):",
    detail:
      "a planning assumption covering the visit, transport and paid time away from work. It is not a billed figure.",
  },
  {
    term: "Cost per recordable injury ($48,000):",
    detail:
      "National Safety Council average cost of a medically consulted work injury in 2024, including wage loss, medical, administrative and employer costs. It is a national average, not the contractor’s claims data.",
    recordableOnly: true,
  },
  {
    term: "Estimated return:",
    detail: "(estimated cost avoided − program cost) ÷ program cost.",
  },
];

export const METHOD_LEAD = {
  strong: "Counts are measured. Dollars are modeled.",
  rest:
    "Encounter and test counts come straight from 1st Response patient charts and order records. The dollar figures are estimates built on the assumptions below.",
};
