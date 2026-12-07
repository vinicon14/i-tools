export const passwordGroups = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%&*+-=?_",
} as const;

export type PasswordGroup = keyof typeof passwordGroups;

function randomIndex(max: number): number {
  const ceiling = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buffer);
  } while ((buffer[0] ?? ceiling) >= ceiling);
  return (buffer[0] ?? 0) % max;
}

export function generatePassword(length: number, groups: PasswordGroup[]): string {
  const selected = [...new Set(groups)];
  if (!Number.isInteger(length) || length < 8 || length > 128)
    throw new Error("Escolha entre 8 e 128 caracteres.");
  if (!selected.length) throw new Error("Selecione pelo menos um tipo de caractere.");
  const pool = selected.map((key) => passwordGroups[key]).join("");
  const result = selected.map((key) => {
    const chars = passwordGroups[key];
    return chars[randomIndex(chars.length)];
  });
  while (result.length < length) result.push(pool[randomIndex(pool.length)]);
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result.join("");
}

export function textStats(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
  return {
    words,
    characters: Array.from(text).length,
    withoutSpaces: Array.from(text.replace(/\s/gu, "")).length,
    paragraphs: text.split(/\n\s*\n/u).filter((p) => p.trim()).length,
    readingMinutes: Math.ceil(words / 200),
  };
}

export function formatJson(input: string, indent: number | undefined) {
  return JSON.stringify(JSON.parse(input), null, indent);
}

export type PercentageMode = "portion" | "discount" | "increase" | "change";
export function calculatePercentage(mode: PercentageMode, first: number, second: number): number {
  if (!Number.isFinite(first) || !Number.isFinite(second))
    throw new Error("Informe dois números válidos.");
  if (mode === "change") {
    if (first === 0) throw new Error("O valor inicial não pode ser zero.");
    const result = ((second - first) / Math.abs(first)) * 100;
    if (!Number.isFinite(result)) throw new Error("Os valores excedem o limite de cálculo.");
    return result;
  }
  const result =
    mode === "portion"
      ? (first * second) / 100
      : first * (1 + (mode === "discount" ? -second : second) / 100);
  if (!Number.isFinite(result)) throw new Error("Os valores excedem o limite de cálculo.");
  return result;
}

export type CalendarDate = { year: number; month: number; day: number };

export type CalendarSpan = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
};

export type DateOrder = "same" | "forward" | "reverse";

export type DateToolErrorCode = "invalid-date" | "birth-after-reference";

export class DateToolError extends Error {
  readonly code: DateToolErrorCode;

  constructor(code: DateToolErrorCode) {
    super(code);
    this.name = "DateToolError";
    this.code = code;
  }
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function utcDayNumber(date: CalendarDate): number {
  return Date.UTC(date.year, date.month - 1, date.day) / 86_400_000;
}

function compareCalendarDates(a: CalendarDate, b: CalendarDate): number {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
}

/** Moves a calendar date by whole months, clamping the day to the target month. */
function shiftMonths(date: CalendarDate, months: number): CalendarDate {
  const index = date.year * 12 + (date.month - 1) + months;
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}

export function parseCalendarDate(value: string): CalendarDate {
  const match = ISO_DATE.exec(value.trim());
  if (!match) throw new DateToolError("invalid-date");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw new DateToolError("invalid-date");
  }
  return { year, month, day };
}

export function todayCalendarDate(now: Date = new Date()): CalendarDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

/** Calendar years, months and days from `from` to `to`, plus the total day count. */
export function calendarSpan(from: CalendarDate, to: CalendarDate): CalendarSpan {
  if (compareCalendarDates(to, from) < 0) throw new DateToolError("invalid-date");
  let years = to.year - from.year;
  if (compareCalendarDates(to, shiftMonths(from, years * 12)) < 0) years -= 1;
  const afterYears = shiftMonths(from, years * 12);
  let months = (to.year - afterYears.year) * 12 + (to.month - afterYears.month);
  if (compareCalendarDates(to, shiftMonths(afterYears, months)) < 0) months -= 1;
  const afterMonths = shiftMonths(afterYears, months);
  return {
    years,
    months,
    days: utcDayNumber(to) - utcDayNumber(afterMonths),
    totalDays: utcDayNumber(to) - utcDayNumber(from),
  };
}

export function calculateAge(birth: CalendarDate, asOf: CalendarDate): CalendarSpan {
  if (compareCalendarDates(asOf, birth) < 0) throw new DateToolError("birth-after-reference");
  return calendarSpan(birth, asOf);
}

export function dateDifference(
  start: CalendarDate,
  end: CalendarDate,
): { span: CalendarSpan; order: DateOrder } {
  const order = compareCalendarDates(start, end);
  if (order === 0) return { span: calendarSpan(start, end), order: "same" };
  if (order < 0) return { span: calendarSpan(start, end), order: "forward" };
  return { span: calendarSpan(end, start), order: "reverse" };
}
