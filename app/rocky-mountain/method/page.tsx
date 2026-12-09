import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { MethodPage } from "@/components/case-study/method-page";
import { getCaseStudy } from "@/content/case-studies";
import { rockyMountainMethodSchema } from "@/lib/schema/method-rocky-mountain";

const study = getCaseStudy("rocky-mountain")!;

export const metadata: Metadata = {
  title: `How We Measured: ${study.name} Case Study | 1st Response`,
  description: `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
  alternates: { canonical: "https://1stresponseoccupational.com/rocky-mountain/method" },
  openGraph: {
    title: `How We Measured: ${study.name} Case Study | 1st Response`,
    description: `Data sources, counting rules and the return calculation behind the ${study.name} case study.`,
    url: "https://1stresponseoccupational.com/rocky-mountain/method",
    type: "article",
  },
};

export default function RockyMountainMethodPage() {
  return (
    <>
      <JsonLd data={rockyMountainMethodSchema} />
      <MethodPage study={study} />
    </>
  );
}
