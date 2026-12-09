import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { MethodPage } from "@/components/case-study/method-page";
import { getCaseStudy } from "@/content/case-studies";
import { blevinsMethodSchema } from "@/lib/schema/method-blevins";

const study = getCaseStudy("blevins")!;

export const metadata: Metadata = {
  title: `How We Measured: ${study.name} Case Study | 1st Response`,
  description: `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
  alternates: { canonical: "https://1stresponseoccupational.com/blevins/method" },
  openGraph: {
    title: `How We Measured: ${study.name} Case Study | 1st Response`,
    description: `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
    url: "https://1stresponseoccupational.com/blevins/method",
    type: "article",
  },
};

export default function BlevinsMethodPage() {
  return (
    <>
      <JsonLd data={blevinsMethodSchema} />
      <MethodPage study={study} />
    </>
  );
}
