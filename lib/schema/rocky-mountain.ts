import { getCaseStudy } from "@/content/case-studies";

const org = { "@id": "https://1stresponseoccupational.com/#organization" };
const base = "https://1stresponseoccupational.com";
const study = getCaseStudy("rocky-mountain")!;

export const rockyMountainSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "articleSection": "Case Study",
      "headline": study.headline,
      "description": study.seo.description,
      "author": { "@type": "Organization", "name": "1st Response Occupational Health and Safety" },
      "publisher": org,
      "datePublished": study.published,
      "dateModified": study.published,
      "mainEntityOfPage": { "@type": "WebPage", "@id": `${base}/rocky-mountain` },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": base },
        { "@type": "ListItem", "position": 2, "name": "Case Studies", "item": `${base}/cases` },
        { "@type": "ListItem", "position": 3, "name": study.name, "item": `${base}/rocky-mountain` },
      ],
    },
  ],
};
