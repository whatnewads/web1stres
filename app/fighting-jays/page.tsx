import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { getCaseStudy } from "@/content/case-studies";
import { fightingJaysSchema } from "@/lib/schema/fighting-jays";

const study = getCaseStudy("fighting-jays")!;

export const metadata: Metadata = {
  title: study.seo.title,
  description: study.seo.description,
  alternates: { canonical: "https://1stresponseoccupational.com/fighting-jays" },
  openGraph: {
    title: study.seo.title,
    description: study.seo.description,
    url: "https://1stresponseoccupational.com/fighting-jays",
    type: "article",
  },
};

export default function FightingJaysPage() {
  if (!study) notFound();
  return (
    <>
      <JsonLd data={fightingJaysSchema} />
      <CaseStudyPage study={study} />
    </>
  );
}
