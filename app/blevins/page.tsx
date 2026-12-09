import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import { CaseStudyPage } from "@/components/case-study/case-study-page";
import { getCaseStudy } from "@/content/case-studies";
import { blevinsSchema } from "@/lib/schema/blevins";

const study = getCaseStudy("blevins")!;

export const metadata: Metadata = {
  title: study.seo.title,
  description: study.seo.description,
  alternates: { canonical: "https://1stresponseoccupational.com/blevins" },
  openGraph: {
    title: study.seo.title,
    description: study.seo.description,
    url: "https://1stresponseoccupational.com/blevins",
    type: "article",
  },
};

export default function BlevinsPage() {
  if (!study) notFound();
  return (
    <>
      <JsonLd data={blevinsSchema} />
      <CaseStudyPage study={study} />
    </>
  );
}
