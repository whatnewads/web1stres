const org = { "@id": "https://1stresponseoccupational.com/#organization" };
const base = "https://1stresponseoccupational.com";

export const employmentSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "Employment — 1st Response Occupational Health",
      "description":
        "Apply to join 1st Response Occupational Health. We hire Onsite Medical Technicians (OMT) and managers to deliver occupational health care on industrial worksites.",
      "url": `${base}/employment`,
      "publisher": org,
      "inLanguage": "en-US",
      "significantLink": `${base}/team`,
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": base },
        { "@type": "ListItem", "position": 2, "name": "Employment", "item": `${base}/employment` },
      ],
    },
  ],
};
