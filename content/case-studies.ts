/**
 * Single source of truth for every case study on the site.
 *
 * Pages render from this module; nothing is hardcoded in JSX. To publish a
 * pending client quote, flip `approved` to true on that study's `quote` —
 * that is the only change required.
 */

export type Chart = {
  title: string;
  caption: string;
  rows: { label: string; value: number; display?: string; reference?: boolean }[];
};

export type CaseStudy = {
  slug: "rocky-mountain" | "blevins" | "fighting-jays";
  name: string;
  owner: string;
  generalContractor: "Mortenson";
  location: string;
  published: string;
  headline: string;
  listingStat: { value: string; label: string };
  stats: { value: string; label: string }[];
  challenge: string;
  /** Each item leads with the action taken, worded as in that site’s PDF. */
  whatWeDid: { service: string; detail: string }[];
  result: string;
  rateChart?: Chart;
  resolvedChart?: Chart;
  reasonsChart: Chart;
  facts: { label: string; value: string }[];
  quote: { text: string; attribution: string; approved: boolean } | null;
  methodNote: string;
  method: {
    serviceDates: string;
    siteFigures: { label: string; value: string; source: string }[];
    siteRules?: string[];
    roiLines: { line: string; calculation: string; amount: string }[];
    /** Fighting Jays has no recordable figure, so those assumptions are omitted. */
    omitRecordableAssumptions?: boolean;
  };
  pdfFile: string;
  seo: { title: string; description: string };
};

const INDUSTRY_RATE_ROW = {
  label: "Construction average (BLS, 2024)",
  value: 2.2,
  display: "2.2",
  reference: true,
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rocky-mountain",
    name: "Rocky Mountain",
    owner: "Xcel Energy",
    generalContractor: "Mortenson",
    location: "Pueblo, Colorado",
    published: "2026-12-09",
    headline:
      "Dust storms, heat and altitude, high winds, and a recordable injury rate 84% below the construction average.",
    listingStat: { value: "84%", label: "below industry injury rate" },
    stats: [
      { value: "84%", label: "below the construction recordable rate (0.35 vs. 2.2)" },
      { value: "98%", label: "of first-aid encounters resolved on site (309 of 314)" },
      { value: "430", label: "drug and alcohol tests run on site" },
      { value: "73%", label: "estimated return on a $415,000 program" },
    ],
    challenge:
      "To provide ongoing support for workers in dry, arid, high altitude desert plains. Winds reaching up to 80MPH, dust storms, intense UV of 11 or more, fungus spores in the soil, cold winters with ice and snow were all new.",
    whatWeDid: [
      {
        service: "Emphasized respiratory protection.",
        detail: "We worked with safety to ensure all workers had some respiratory protection in the field.",
      },
      {
        service: "Emphasized hydration with electrolytes and water.",
        detail: "Passing out electrolytes and water daily to prevent heat illness caused by dehydration.",
      },
      {
        service: "Snake education.",
        detail: "Wellness Wednesdays focused on snake identification, environmental hazards along with normal topics.",
      },
    ],
    result:
      "1 OSHA recordable in 575,000 worker-hours, where the industry rate predicts about 6. Workers stayed on the job: 309 of 314 encounters closed on site. We prevented the main environmental stressors on the workers with preventative actions.",
    rateChart: {
      title: "Recordable injury rate",
      caption: "Recordables per 200,000 worker-hours",
      rows: [
        { label: "Rocky Mountain", value: 0.35, display: "0.35" },
        INDUSTRY_RATE_ROW,
      ],
    },
    reasonsChart: {
      title: "Top reasons for work-related visits",
      caption: "Visits, Nov 2024 – Mar 2026",
      rows: [
        { label: "Extremity pain", value: 26 },
        { label: "Back and neck pain", value: 22 },
        { label: "Joint pain", value: 18 },
        { label: "Insect and bug bites", value: 11 },
        { label: "Abrasions", value: 8 },
      ],
    },
    facts: [
      { label: "On site", value: "Nov 2024 – Mar 2026" },
      { label: "Peak workforce", value: "500" },
      { label: "Worker-hours", value: "575,000" },
      { label: "Personal care", value: "198 of 201 resolved on site" },
    ],
    quote: {
      text:
        "Conversation was open, respectful, and clear, which helped build a healthy working relationship between [Mortenson] and 1st Response.",
      attribution: "Superintendent, Mortenson · Rocky Mountain Solar Project",
      approved: false,
    },
    methodNote:
      "Counts come from 1st Response patient charts and order records. Worker-hours and peak workforce were estimated mathematically. Recordables were reported by the general contractor OSHA 300 log. Industry rate: Bureau of Labor Statistics, private construction, 2024. Dollar figures are estimates.",
    method: {
      serviceDates: "Nov 19, 2024 – Mar 5, 2026",
      siteFigures: [
        { label: "Visits charted", value: "542", source: "1st Response patient charts" },
        { label: "Encounters after the 4-day rule", value: "314 (113 work-related, 201 personal)", source: "1st Response patient charts" },
        { label: "Follow-up visits", value: "228", source: "1st Response patient charts" },
        { label: "Resolved on site", value: "309 of 314 (111 of 113 work-related, 198 of 201 personal)", source: "1st Response patient charts" },
        { label: "Drug and alcohol tests", value: "430 (363 drug screens, 67 alcohol tests; 292 pre-employment, 129 post-accident, 9 other)", source: "1st Response order records" },
        { label: "OSHA recordables", value: "1", source: "Reported by the general contractor" },
        { label: "Worker-hours", value: "575,000", source: "Reported by the general contractor" },
        { label: "Peak workforce", value: "500", source: "Reported by the general contractor" },
        { label: "Recordable rate", value: "0.35 per 200,000 hours", source: "Calculated" },
        { label: "Program cost", value: "$415,000", source: "1st Response contract value" },
      ],
      roiLines: [
        { line: "Offsite visits avoided", calculation: "309 × $1,500", amount: "$463,500" },
        { line: "Recordables avoided", calculation: "(575,000 ÷ 200,000 × 2.2 = 6.325 expected) − 1 recorded = 5.325 × $48,000", amount: "$255,600" },
        { line: "Estimated cost avoided", calculation: "$463,500 + $255,600", amount: "$719,100" },
        { line: "Net savings", calculation: "$719,100 − $415,000", amount: "$304,100" },
        { line: "Estimated return", calculation: "$304,100 ÷ $415,000", amount: "73%" },
      ],
    },
    pdfFile: "rocky-mountain-case-study.pdf",
    seo: {
      title: "Rocky Mountain Case Study: Recordable Rate 84% Below Industry | 1st Response",
      description:
        "On a dusty, high-altitude Xcel Energy solar build near Pueblo, Colorado, 1st Response resolved 309 of 314 first-aid encounters on site. The recordable rate came in 84% below the construction average.",
    },
  },

  {
    slug: "blevins",
    name: "Blevins",
    owner: "NGR",
    generalContractor: "Mortenson",
    location: "Eddy, Texas",
    published: "2026-12-09",
    headline:
      "Two medics, two jobs: one in the field, one in the clinic. The recordable injury rate came in 75% below the construction average.",
    listingStat: { value: "75%", label: "below industry injury rate" },
    stats: [
      { value: "75%", label: "below the construction recordable rate (0.54 vs. 2.2)" },
      { value: "98%", label: "of first-aid encounters resolved on site (369 of 375)" },
      { value: "308", label: "drug and alcohol tests run on site" },
      { value: "62%", label: "estimated return on a $525,000 program" },
    ],
    challenge:
      "Blevins was one of 1st Response’s first sites with two full time medic positions. Mortenson wanted one medic in the field with the crews and one in the clinic. This means double stock, double vehicles, keeping both medics where the client needed them, across a 500-person build, for 19 months.",
    whatWeDid: [
      {
        service: "Onsite medics.",
        detail: "Two NREMT positions: one in the field, one in the clinic, switching places during noon break.",
      },
      {
        service: "Physician telemedicine.",
        detail: "Cases were escalated by video to our medical director as needed for various orders.",
      },
      {
        service: "PRN help.",
        detail: "Part time employees were hired for the increased man hours.",
      },
    ],
    result:
      "Maydays had a shorter than average response time. Field medic responded while the clinic medic got the treatment supplies ready. 2 OSHA recordables in 740,000 worker-hours, where the industry rate predicts about 8. Workers stayed on the job: 369 of 375 encounters closed on site.",
    rateChart: {
      title: "Recordable injury rate",
      caption: "Recordables per 200,000 worker-hours",
      rows: [
        { label: "Blevins", value: 0.54, display: "0.54" },
        INDUSTRY_RATE_ROW,
      ],
    },
    reasonsChart: {
      title: "Top reasons for work-related visits",
      caption: "Visits, May 2024 – Dec 2025",
      rows: [
        { label: "Joint pain", value: 52 },
        { label: "Extremity pain", value: 42 },
        { label: "Back and neck pain", value: 30 },
        { label: "Lacerations", value: 19 },
        { label: "Abrasions", value: 14 },
      ],
    },
    facts: [
      { label: "On site", value: "May 2024 – Dec 2025" },
      { label: "Peak workforce", value: "500" },
      { label: "Worker-hours", value: "740,000" },
      { label: "Personal care", value: "242 of 246 resolved on site" },
    ],
    quote: {
      text:
        "1st Response does not just meet expectations. They set the standard for what exceptional on-site medical support should look like. I would recommend 1st Response without hesitation to any construction project looking for outstanding medical professionals who truly put people first.",
      attribution: "Mechanical Superintendent, Mortenson · Blevins Solar Project",
      approved: false,
    },
    methodNote:
      "Counts come from 1st Response patient charts and order records. Worker-hours and peak workforce were estimated mathematically. Recordables were reported by the general contractor OSHA 300 log. Industry rate: Bureau of Labor Statistics, private construction, 2024. Dollar figures are estimates.",
    method: {
      serviceDates: "May 21, 2024 – Dec 17, 2025",
      siteRules: ["Charts logged under a different site’s location are removed."],
      siteFigures: [
        { label: "Visits charted", value: "649, by 240 individual workers", source: "1st Response patient charts" },
        { label: "Encounters after the 4-day rule", value: "375 (129 work-related, 246 personal)", source: "1st Response patient charts" },
        { label: "Follow-up visits", value: "274", source: "1st Response patient charts" },
        { label: "Resolved on site", value: "369 of 375 (127 of 129 work-related, 242 of 246 personal)", source: "1st Response patient charts" },
        { label: "Drug and alcohol tests", value: "308 (204 drug screens, 104 alcohol tests; 108 post-accident, 101 pre-employment, 95 random, 4 reasonable suspicion)", source: "1st Response order records" },
        { label: "OSHA recordables", value: "2", source: "Reported by the general contractor" },
        { label: "Worker-hours", value: "740,000", source: "Reported by the general contractor" },
        { label: "Peak workforce", value: "500", source: "Reported by the general contractor" },
        { label: "Recordable rate", value: "0.54 per 200,000 hours", source: "Calculated" },
        { label: "Program cost", value: "$525,000", source: "1st Response contract value" },
      ],
      roiLines: [
        { line: "Offsite visits avoided", calculation: "369 × $1,500", amount: "$553,500" },
        { line: "Recordables avoided", calculation: "(740,000 ÷ 200,000 × 2.2 = 8.14 expected) − 2 recorded = 6.14 × $48,000", amount: "$294,720" },
        { line: "Estimated cost avoided", calculation: "$553,500 + $294,720", amount: "$848,220" },
        { line: "Net savings", calculation: "$848,220 − $525,000", amount: "$323,220" },
        { line: "Estimated return", calculation: "$323,220 ÷ $525,000", amount: "62%" },
      ],
    },
    pdfFile: "blevins-case-study.pdf",
    seo: {
      title: "Blevins Case Study: Recordable Rate 75% Below Industry | 1st Response",
      description:
        "On a two-medic NGR solar build near Eddy, Texas, 1st Response resolved 369 of 375 first-aid encounters on site. The recordable rate came in 75% below the construction average.",
    },
  },

  {
    slug: "fighting-jays",
    name: "Fighting Jays",
    owner: "TotalEnergies",
    generalContractor: "Mortenson",
    location: "Guy, Texas",
    published: "2026-12-09",
    headline:
      "A rice paddy solar farm — hail, bugs, and heat. 97% of work-related injuries were still treated to resolution on site.",
    listingStat: { value: "97%", label: "of work-related injuries treated on site" },
    stats: [
      { value: "143/148", label: "work-related injuries resolved on site" },
      { value: "97%", label: "of all first-aid encounters resolved on site (237 of 245)" },
      { value: "292", label: "drug and alcohol tests run on site" },
      { value: "256%", label: "estimated return on a program of about $100,000" },
    ],
    challenge:
      "To provide ongoing support after a giant hailstorm caused massive amounts of rework to replace solar panels, on a former rice paddy, muddy enough to sink to your knees. Mosquitoes, wasps, bees, heat and humidity were environmental concerns. Team members reported injuries later, more often.",
    whatWeDid: [
      {
        service: "Altered protocol.",
        detail: "A protocol was developed for cellulitis — epsom salt soaks alternating with compression therapy completely resolves cellulitis from insect bites and stings, for team members reporting injuries later.",
      },
      {
        service: "Determining cause.",
        detail: "Heat illness for workers determined to be caused by dehydration with excessive activity in a hot environment. Treated with hydration, rest, and convective cooling.",
      },
    ],
    result:
      "245 team members saw the OMT. Bug bites and heat were the top work-related complaints. 237 of the 245 encounters closed on site.",
    resolvedChart: {
      title: "Encounters resolved on site",
      caption: "Share closed with a completed 1st Response visit",
      rows: [
        { label: "Work-related (143 of 148)", value: 96.6, display: "96.6%" },
        { label: "Personal (94 of 97)", value: 96.9, display: "96.9%" },
      ],
    },
    reasonsChart: {
      title: "Top reasons for work-related visits",
      caption: "Visits, Apr – Dec 2024",
      rows: [
        { label: "Insect and bug bites", value: 55 },
        { label: "Suspected heat illness", value: 29 },
        { label: "Extremity pain", value: 12 },
        { label: "Eye irritation", value: 9 },
        { label: "Back and neck pain", value: 5 },
      ],
    },
    facts: [
      { label: "On site", value: "Apr – Dec 2024" },
      { label: "Peak workforce", value: "340" },
      { label: "Average workforce", value: "260" },
      { label: "Workers seen", value: "176" },
    ],
    quote: {
      text:
        "Having 1st Response onsite at the Fighting Jays Solar Project provided significant value to Mortenson by strengthening our overall safety program and ensuring our workforce had immediate access to professional medical care. Their prompt response to injuries, onsite treatment, and coordination with our Safety Team helped minimize disruptions to construction activities while prioritizing the health and well-being of our team members and trade partners. Having dedicated medical support onsite gave our workforce an added level of confidence and reinforced our commitment to creating a safe working environment for everyone.",
      attribution: "Safety Engineer, Mortenson · Fighting Jays Solar Project",
      approved: true,
    },
    methodNote:
      "Counts come from 1st Response patient charts and order records. Worker-hours and peak workforce were estimated mathematically. Industry rate: Bureau of Labor Statistics, private construction, 2024. Dollar figures are estimates and the program cost is approximate.",
    method: {
      serviceDates: "Apr 15 – Dec 10, 2024 (charted encounters run Apr 15 – Nov 26, 2024)",
      omitRecordableAssumptions: true,
      siteFigures: [
        { label: "Visits charted", value: "343", source: "1st Response patient charts" },
        { label: "Encounters after the 4-day rule", value: "245 (148 work-related, 97 personal)", source: "1st Response patient charts" },
        { label: "Follow-up visits", value: "98", source: "1st Response patient charts" },
        { label: "Resolved on site", value: "237 of 245 (143 of 148 work-related, 94 of 97 personal)", source: "1st Response patient charts" },
        { label: "Drug and alcohol tests", value: "292 (228 drug screens, 64 alcohol tests; 157 pre-employment, 67 post-accident, 45 random, 23 other)", source: "1st Response order records" },
        { label: "Peak workforce", value: "340", source: "General contractor’s safety department" },
        { label: "Average workforce", value: "260", source: "General contractor’s safety department" },
        { label: "Workers seen", value: "176", source: "1st Response patient charts" },
        { label: "Program cost", value: "about $100,000", source: "1st Response, approximate and rounded" },
      ],
      roiLines: [
        { line: "Offsite visits avoided", calculation: "237 × $1,500", amount: "$355,500" },
        { line: "Net savings", calculation: "$355,500 − $100,000", amount: "$255,500" },
        { line: "Estimated return", calculation: "$255,500 ÷ $100,000", amount: "256%" },
      ],
    },
    pdfFile: "fighting-jays-case-study.pdf",
    seo: {
      title: "Fighting Jays Case Study: 97% of Work Injuries Treated On Site | 1st Response",
      description:
        "On a former rice paddy after a hailstorm, through mud, mosquitoes and heat, 1st Response resolved 143 of 148 work-related injuries on site at TotalEnergies’ Fighting Jays solar project.",
    },
  },
];

export const CASE_STUDY_SLUGS = caseStudies.map((c) => c.slug);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

/** Listing-page meta description. */
export const CASES_META_DESCRIPTION =
  "Onsite medical care on three Mortenson solar construction projects: 934 first-aid encounters, 915 resolved on site, and 1,030 drug and alcohol tests. Mortenson awarded 1st Response the contract for all three sites.";
