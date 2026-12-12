import type { Metadata } from "next";
import { ResumeView } from "@/components/documents/resume-view";
import { PROFILE } from "@/lib/data/documents";

export const metadata: Metadata = {
  title: `Resume | ${PROFILE.name}`,
  description:
    "Resume of Mitali Bardolia: Senior FP&A Analyst at GEICO, MS in Quantitative Finance (3.92 GPA), skills, projects, and FINRA SIE.",
};

export default function ResumePage() {
  return <ResumeView />;
}
