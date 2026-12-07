import { createFileRoute, notFound } from "@tanstack/react-router";
import { AgeCalculator } from "@/components/site/AgeCalculator";
import { toolHead } from "@/components/site/ToolLayout";
import { getAgeTranslations } from "@/lib/age-translations";
import { isValidLanguage, type LanguageCode } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/calculadora-de-idade")({
  staticData: { sitemap: true },
  beforeLoad: ({ params }) => {
    if (!isValidLanguage(params.lang) || params.lang === "pt") throw notFound();
  },
  head: ({ params }) => {
    const lang = params.lang as LanguageCode;
    const copy = getAgeTranslations(lang);
    return toolHead("calculadora-de-idade", copy.seoTitle, copy.seoDescription, copy.faq, lang);
  },
  component: LocalizedAgePage,
});

function LocalizedAgePage() {
  const { lang } = Route.useParams();
  if (!isValidLanguage(lang) || lang === "pt") throw notFound();
  return <AgeCalculator lang={lang} />;
}
