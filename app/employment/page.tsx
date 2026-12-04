import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import { employmentSchema } from "@/lib/schema/employment";
import { EmploymentFormClient } from "@/components/employment-form-client";

export const metadata: Metadata = {
  title: "Employment — Apply to Join Our Team | 1st Response Occupational Health",
  description:
    "Apply to 1st Response Occupational Health. We hire Onsite Medical Technicians (OMT) and managers to deliver occupational health care on industrial worksites. Submit your résumé online.",
};

export default function EmploymentPage() {
  return (
    <>
      <JsonLd data={employmentSchema} />
      <EmploymentFormClient />
    </>
  );
}
