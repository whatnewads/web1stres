import { caseStudies, CASES_META_DESCRIPTION } from "@/content/case-studies";

const org = { "@id": "https://1stresponseoccupational.com/#organization" };
const base = "https://1stresponseoccupational.com";

export const casesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "name": "Client Case Studies — 1st Response Occupational Health",
      "url": `${base}/cases`,
      "description": CASES_META_DESCRIPTION,
      "publisher": org,
    },
    {
      "@type": "ItemList",
      "name": "Client Case Studies",
      "numberOfItems": caseStudies.length,
      "itemListElement": caseStudies.map((study, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": study.name,
        "url": `${base}/${study.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": base },
        { "@type": "ListItem", "position": 2, "name": "Case Studies", "item": `${base}/cases` },
      ],
    },
  ],
};
