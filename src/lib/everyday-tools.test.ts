import { describe, expect, it } from "vitest";
import {
  calculateAge,
  calculatePercentage,
  calendarSpan,
  dateDifference,
  DateToolError,
  formatJson,
  generatePassword,
  parseCalendarDate,
  passwordGroups,
  textStats,
} from "./everyday-tools";

describe("passwords", () => {
  it("generates the requested length with every selected group", () => {
    const groups = ["lowercase", "uppercase", "numbers", "symbols"] as const;
    const password = generatePassword(20, [...groups]);
    expect(password).toHaveLength(20);
    for (const group of groups)
      expect([...password].some((c) => passwordGroups[group].includes(c))).toBe(true);
  });
  it("uses only selected characters", () => {
    expect(generatePassword(32, ["numbers"])).toMatch(/^\d{32}$/);
  });
  it("rejects invalid length or no groups", () => {
    expect(() => generatePassword(7, ["numbers"])).toThrow();
    expect(() => generatePassword(129, ["numbers"])).toThrow();
    expect(() => generatePassword(20, [])).toThrow();
  });
});
describe("text statistics", () => {
  it("counts words, Unicode characters and paragraphs", () => {
    expect(textStats("Olá mundo\n\nOi 😀")).toEqual({
      words: 4,
      characters: 15,
      withoutSpaces: 11,
      paragraphs: 2,
      readingMinutes: 1,
    });
  });
  it("counts empty text as zero", () => {
    expect(textStats("").words).toBe(0);
    expect(textStats("").readingMinutes).toBe(0);
  });
  it("estimates reading time at 200 words per minute", () => {
    expect(textStats(Array(201).fill("palavra").join(" ")).readingMinutes).toBe(2);
  });
});
describe("JSON", () => {
  it("formats and compacts valid JSON", () => {
    expect(formatJson('{"a":1}', 2)).toBe('{\n  "a": 1\n}');
    expect(formatJson('{ "a": 1 }', undefined)).toBe('{"a":1}');
  });
  it("rejects invalid JSON", () => {
    expect(() => formatJson('{"a":}', 2)).toThrow();
  });
});
describe("percentages", () => {
  it("calculates a portion", () => {
    expect(calculatePercentage("portion", 200, 15)).toBe(30);
  });
  it("calculates a discount", () => {
    expect(calculatePercentage("discount", 200, 15)).toBe(170);
  });
  it("calculates an increase", () => {
    expect(calculatePercentage("increase", 200, 15)).toBeCloseTo(230);
  });
  it("calculates percentage change", () => {
    expect(calculatePercentage("change", 200, 230)).toBe(15);
    expect(calculatePercentage("change", 200, 170)).toBe(-15);
  });
  it("rejects a zero baseline", () => {
    expect(() => calculatePercentage("change", 0, 10)).toThrow();
  });
  it("rejects nonfinite results", () => {
    expect(() => calculatePercentage("portion", Infinity, 2)).toThrow();
  });
});

const date = (value: string) => parseCalendarDate(value);

describe("calendar age and date difference", () => {
  it("counts calendar years, months and days", () => {
    expect(calendarSpan(date("2000-01-15"), date("2026-12-07"))).toEqual({
      years: 26,
      months: 10,
      days: 22,
      totalDays: 9823,
    });
  });
  it("borrows across shorter months instead of assuming 30 days", () => {
    expect(calendarSpan(date("1990-01-31"), date("1990-03-01"))).toMatchObject({
      years: 0,
      months: 1,
      days: 1,
      totalDays: 29,
    });
    expect(calendarSpan(date("2024-01-31"), date("2024-03-01"))).toMatchObject({
      years: 0,
      months: 1,
      days: 1,
    });
    expect(calendarSpan(date("2024-01-31"), date("2024-03-31"))).toMatchObject({
      years: 0,
      months: 2,
      days: 0,
    });
  });
  it("clamps a leap-day anniversary to the last valid day", () => {
    expect(calculateAge(date("2020-02-29"), date("2021-02-28"))).toMatchObject({
      years: 1,
      months: 0,
      days: 0,
    });
    expect(calculateAge(date("2020-02-29"), date("2021-03-01"))).toMatchObject({
      years: 1,
      months: 0,
      days: 1,
    });
  });
  it("counts whole days across leap and common years", () => {
    expect(calendarSpan(date("2023-01-01"), date("2024-01-01")).totalDays).toBe(365);
    expect(calendarSpan(date("2024-01-01"), date("2025-01-01")).totalDays).toBe(366);
    expect(calendarSpan(date("2024-01-01"), date("2024-01-31")).totalDays).toBe(30);
    expect(calendarSpan(date("2023-12-31"), date("2024-01-01"))).toMatchObject({
      years: 0,
      months: 0,
      days: 1,
      totalDays: 1,
    });
  });
  it("rejects dates that are not on the calendar", () => {
    for (const value of [
      "2021-02-29",
      "1900-02-29",
      "2024-04-31",
      "2024-00-10",
      "2024-13-01",
      "2024-1-01",
    ]) {
      expect(() => parseCalendarDate(value)).toThrow(DateToolError);
    }
    expect(parseCalendarDate("2000-02-29")).toEqual({ year: 2000, month: 2, day: 29 });
  });
  it("rejects a birth date after the reference date", () => {
    expect(() => calculateAge(date("2026-12-08"), date("2026-12-07"))).toThrow(DateToolError);
    try {
      calculateAge(date("2026-12-08"), date("2026-12-07"));
    } catch (error) {
      expect(error).toBeInstanceOf(DateToolError);
      expect((error as DateToolError).code).toBe("birth-after-reference");
    }
  });
  it("reports the same span when the later date is entered first", () => {
    const forward = dateDifference(date("2020-01-10"), date("2024-06-15"));
    const reverse = dateDifference(date("2024-06-15"), date("2020-01-10"));
    expect(forward.order).toBe("forward");
    expect(reverse.order).toBe("reverse");
    expect(reverse.span).toEqual(forward.span);
    expect(dateDifference(date("2024-06-15"), date("2024-06-15"))).toEqual({
      span: { years: 0, months: 0, days: 0, totalDays: 0 },
      order: "same",
    });
  });
});
