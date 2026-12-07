import { describe, expect, it } from "vitest";
import { getAgeTranslations } from "./age-translations";
import { getTool } from "./catalog";
import { LANGUAGES } from "./i18n";
import { translations } from "./translations";

describe("age calculator copy", () => {
  it("keeps Portuguese SEO aligned with the catalog", () => {
    const copy = getAgeTranslations("pt");
    expect(getTool("calculadora-de-idade")?.seo).toEqual({
      title: copy.seoTitle,
      description: copy.seoDescription,
      context: copy.context,
    });
    expect(translations.pt.tools["calculadora-de-idade"]).toEqual({
      name: "Calculadora de idade e diferença entre datas",
      summary: "Idade exata em anos, meses e dias, ou o intervalo entre duas datas.",
    });
  });

  it("has usable copy, FAQ and a span phrase in every language", () => {
    for (const language of LANGUAGES) {
      const copy = getAgeTranslations(language.code);
      const card = translations[language.code].tools["calculadora-de-idade"];
      expect(card?.name.length).toBeGreaterThan(3);
      expect(card?.summary.length).toBeGreaterThan(10);
      expect(copy.seoTitle).toContain("i-Tools");
      expect(copy.seoDescription.length).toBeGreaterThan(40);
      expect(copy.context.length).toBeGreaterThan(40);
      expect(copy.intro.length).toBeGreaterThan(10);
      expect(copy.faq).toHaveLength(4);
      for (const item of copy.faq) {
        expect(item.q.length).toBeGreaterThan(5);
        expect(item.a.length).toBeGreaterThan(20);
      }
      expect(copy.formatSpan(1, 0, 2).length).toBeGreaterThan(3);
      expect(copy.aboutHeading(card?.name ?? "tool")).toContain(card?.name ?? "tool");
    }
  });

  it("formats plural calendar spans", () => {
    expect(getAgeTranslations("pt").formatSpan(1, 0, 2)).toBe("1 ano, 0 meses e 2 dias");
    expect(getAgeTranslations("pt").formatSpan(2, 1, 0)).toBe("2 anos, 1 mês e 0 dias");
    expect(getAgeTranslations("en").formatSpan(1, 0, 2)).toBe("1 year, 0 months and 2 days");
    expect(getAgeTranslations("fr").formatSpan(0, 1, 2)).toBe("0 an, 1 mois et 2 jours");
    expect(getAgeTranslations("ru").formatSpan(21, 2, 5)).toBe("21 год, 2 месяца и 5 дней");
    expect(getAgeTranslations("ru").formatSpan(11, 0, 1)).toBe("11 лет, 0 месяцев и 1 день");
    expect(getAgeTranslations("pl").formatSpan(22, 12, 5)).toBe("22 lata, 12 miesięcy i 5 dni");
    expect(getAgeTranslations("uk").formatSpan(1, 2, 5)).toBe("1 рік, 2 місяці і 5 днів");
    expect(getAgeTranslations("ja").formatSpan(26, 10, 22)).toBe("26年10か月22日");
    expect(getAgeTranslations("ar").formatSpan(1, 2, 5)).toBe("1 سنة، 2 شهران و 5 أيام");
  });
});
