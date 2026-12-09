import { getCaseStudy } from "@/content/case-studies";

const org = { "@id": "https://1stresponseoccupational.com/#organization" };
const base = "https://1stresponseoccupational.com";
const study = getCaseStudy("blevins")!;

export const blevinsMethodSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": `How We Measured: ${study.name} Case Study`,
      "description": `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
      "url": `${base}/blevins/method`,
      "publisher": org,
      "inLanguage": "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Case studies", "item": `${base}/cases` },
        { "@type": "ListItem", "position": 2, "name": study.name, "item": `${base}/blevins` },
        { "@type": "ListItem", "position": 3, "name": "Method", "item": `${base}/blevins/method` },
      ],
    },
  ],
};
