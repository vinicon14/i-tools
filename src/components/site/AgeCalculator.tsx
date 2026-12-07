import { Calculator } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { getAgeTranslations } from "@/lib/age-translations";
import { getTool } from "@/lib/catalog";
import {
  calculateAge,
  dateDifference,
  DateToolError,
  parseCalendarDate,
  todayCalendarDate,
  type CalendarDate,
  type CalendarSpan,
  type DateOrder,
} from "@/lib/everyday-tools";
import type { LanguageCode } from "@/lib/i18n";
import { getHtmlLang } from "@/lib/seo";
import { getTranslations } from "@/lib/translations";
import { panel, ToolLayout } from "./ToolLayout";

type Mode = "age" | "diff";

type Result = {
  span: CalendarSpan;
  order: DateOrder;
  reference: CalendarDate;
};

function formatDate(date: CalendarDate, lang: LanguageCode): string {
  return new Intl.DateTimeFormat(getHtmlLang(lang), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
}

export function AgeCalculator({ lang }: { lang: LanguageCode }) {
  const copy = getAgeTranslations(lang);
  const t = getTranslations(lang);
  const tool = getTool("calculadora-de-idade");
  const toolName = t.tools["calculadora-de-idade"]?.name ?? tool?.name;
  const categoryName = tool
    ? t.categories[tool.category as keyof typeof t.categories]?.name
    : undefined;
  const modeId = useId();
  const birthId = useId();
  const asOfId = useId();
  const startId = useId();
  const endId = useId();
  const hintId = useId();
  const [mode, setMode] = useState<Mode>("age");
  const [birth, setBirth] = useState("");
  const [asOf, setAsOf] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  function clearResult() {
    setResult(null);
    setError("");
  }

  function messageFor(err: unknown): string {
    if (err instanceof DateToolError) {
      if (err.code === "birth-after-reference") return copy.errors.futureBirth;
      return copy.errors.invalid;
    }
    return copy.errors.invalid;
  }

  function calculate(event: FormEvent) {
    event.preventDefault();
    try {
      if (mode === "age") {
        if (!birth.trim()) throw new Error("missing");
        const birthDate = parseCalendarDate(birth);
        const reference = asOf.trim() ? parseCalendarDate(asOf) : todayCalendarDate();
        setResult({ span: calculateAge(birthDate, reference), order: "forward", reference });
      } else {
        if (!start.trim() || !end.trim()) throw new Error("missing");
        const diff = dateDifference(parseCalendarDate(start), parseCalendarDate(end));
        setResult({ span: diff.span, order: diff.order, reference: parseCalendarDate(end) });
      }
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error && err.message === "missing" ? copy.errors.missing : messageFor(err),
      );
    }
  }

  return (
    <ToolLayout
      slug="calculadora-de-idade"
      intro={copy.intro}
      faq={copy.faq}
      lang={lang}
      toolName={toolName}
      categoryName={categoryName}
      context={copy.context}
      aboutHeading={toolName ? copy.aboutHeading(toolName) : undefined}
      translations={{
        home: t.nav.home,
        faq: t.common.faq,
        alsoIn: t.common.alsoIn,
      }}
    >
      <form onSubmit={calculate} noValidate className={`${panel} max-w-3xl`}>
        <label htmlFor={modeId} className="text-sm font-semibold">
          {copy.modeLabel}
        </label>
        <select
          id={modeId}
          value={mode}
          onChange={(event) => {
            setMode(event.target.value as Mode);
            clearResult();
          }}
          className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3"
        >
          <option value="age">{copy.modeAge}</option>
          <option value="diff">{copy.modeDiff}</option>
        </select>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {mode === "age" ? (
            <>
              <div>
                <label htmlFor={birthId} className="text-sm font-semibold">
                  {copy.birth}
                </label>
                <input
                  id={birthId}
                  type="date"
                  lang={getHtmlLang(lang)}
                  autoComplete="bday"
                  value={birth}
                  onChange={(event) => {
                    setBirth(event.target.value);
                    clearResult();
                  }}
                  className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3"
                />
              </div>
              <div>
                <label htmlFor={asOfId} className="text-sm font-semibold">
                  {copy.asOf}
                </label>
                <input
                  id={asOfId}
                  type="date"
                  lang={getHtmlLang(lang)}
                  value={asOf}
                  aria-describedby={hintId}
                  onChange={(event) => {
                    setAsOf(event.target.value);
                    clearResult();
                  }}
                  className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3"
                />
                <p id={hintId} className="mt-2 text-xs text-muted-foreground">
                  {copy.asOfHint}
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <label htmlFor={startId} className="text-sm font-semibold">
                  {copy.start}
                </label>
                <input
                  id={startId}
                  type="date"
                  lang={getHtmlLang(lang)}
                  value={start}
                  onChange={(event) => {
                    setStart(event.target.value);
                    clearResult();
                  }}
                  className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3"
                />
              </div>
              <div>
                <label htmlFor={endId} className="text-sm font-semibold">
                  {copy.end}
                </label>
                <input
                  id={endId}
                  type="date"
                  lang={getHtmlLang(lang)}
                  value={end}
                  onChange={(event) => {
                    setEnd(event.target.value);
                    clearResult();
                  }}
                  className="mt-2 h-12 w-full rounded-md border border-input bg-background px-3"
                />
              </div>
            </>
          )}
        </div>
        <Button type="submit" className="mt-6">
          <Calculator aria-hidden />
          {copy.calculate}
        </Button>
        <div aria-live="polite" className="mt-6 min-h-24 border-t border-border pt-5">
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          {result && (
            <>
              <p className="text-sm text-muted-foreground">{copy.result}</p>
              <output className="mt-2 block text-3xl tabular-nums">
                {copy.formatSpan(result.span.years, result.span.months, result.span.days)}
              </output>
              <p className="mt-3 text-sm text-muted-foreground">
                {copy.totalDays}:{" "}
                <span className="font-mono text-foreground">
                  {new Intl.NumberFormat(getHtmlLang(lang)).format(result.span.totalDays)}
                </span>
              </p>
              {mode === "age" && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {copy.reference(formatDate(result.reference, lang))}
                </p>
              )}
              {mode === "diff" && result.order === "reverse" && (
                <p className="mt-2 text-sm text-muted-foreground">{copy.reverseNote}</p>
              )}
            </>
          )}
        </div>
      </form>
    </ToolLayout>
  );
}
