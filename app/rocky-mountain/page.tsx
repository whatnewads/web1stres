import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { getCaseStudy } from "@/content/case-studies";
import { rockyMountainSchema } from "@/lib/schema/rocky-mountain";

const study = getCaseStudy("rocky-mountain")!;

export const metadata: Metadata = {
  title: study.seo.title,
  description: study.seo.description,
  alternates: { canonical: "https://1stresponseoccupational.com/rocky-mountain" },
  openGraph: {
    title: study.seo.title,
    description: study.seo.description,
    url: "https://1stresponseoccupational.com/rocky-mountain",
    type: "article",
  },
};

export default function RockyMountainPage() {
  if (!study) notFound();
  return (
    <>
      <JsonLd data={rockyMountainSchema} />
      <CaseStudyPage study={study} />
    </>
  );
}
