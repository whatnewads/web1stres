import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { LeadForm } from "@/components/case-study/lead-form";
import { NAVY, SLATE } from "@/components/case-study/tokens";

export const metadata: Metadata = {
  title: "Download a case study | 1st Response Occupational Health",
  description: "Sign up to download the full case study PDF.",
  robots: { index: false, follow: true },
};

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function DownloadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <div className="max-w-[640px] mx-auto px-4 lg:px-6 py-12 lg:py-16">
      <h1 className="m-0 mb-3" style={{ color: NAVY, fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 700 }}>
        Download the {study.name} case study
      </h1>
      <p className="m-0 mb-8" style={{ color: SLATE, fontSize: "16px", lineHeight: 1.6 }}>
        Tell us where to send it and the PDF is yours. You can read the full case study{" "}
        <Link href={`/${study.slug}`} className="underline" style={{ color: "#C2410C" }}>
          on the web
        </Link>{" "}
        without signing up.
      </p>

      <div className="rounded-xl p-6" style={{ backgroundColor: "#F1F5F9" }}>
        <LeadForm slug={study.slug} caseStudyName={study.name} idPrefix={`page-${study.slug}`} />
      </div>
    </div>
  );
}
