import type { Metadata } from "next";
import { RecommendationView } from "@/components/documents/recommendation-view";
import { PROFILE, RECOMMENDATION_LETTER } from "@/lib/data/documents";

export const metadata: Metadata = {
  title: `GEICO Recommendation Letter | ${PROFILE.name}`,
  description: `Recommendation letter for ${PROFILE.name} written by ${RECOMMENDATION_LETTER.author.name}, ${RECOMMENDATION_LETTER.author.title} at GEICO.`,
};

export default function RecommendationPage() {
  return <RecommendationView />;
}
