import { getCaseStudy } from "@/content/case-studies";

const org = { "@id": "https://1stresponseoccupational.com/#organization" };
const base = "https://1stresponseoccupational.com";
const study = getCaseStudy("fighting-jays")!;

export const fightingJaysMethodSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": `How We Measured: ${study.name} Case Study`,
      "description": `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
      "url": `${base}/fighting-jays/method`,
      "publisher": org,
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Case studies", "item": `${base}/cases` },
        { "@type": "ListItem", "position": 2, "name": study.name, "item": `${base}/fighting-jays` },
        { "@type": "ListItem", "position": 3, "name": "Method", "item": `${base}/fighting-jays/method` },
      ],
    },
  ],
};
