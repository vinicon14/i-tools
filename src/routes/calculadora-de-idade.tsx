import { createFileRoute } from "@tanstack/react-router";
import { AgeCalculator } from "@/components/site/AgeCalculator";
import { toolHead } from "@/components/site/ToolLayout";
import { getAgeTranslations } from "@/lib/age-translations";

const copy = getAgeTranslations("pt");

export const Route = createFileRoute("/calculadora-de-idade")({
  staticData: { sitemap: true },
  head: () => toolHead("calculadora-de-idade", copy.seoTitle, copy.seoDescription, copy.faq),
  component: AgePage,
});

function AgePage() {
  return <AgeCalculator lang="pt" />;
}
