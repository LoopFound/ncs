import { describe, expect, it } from "vitest";
import { istYearMonth, parseIstInput, startOfIstDay, toIstInput } from "@/lib/ist";

describe("store time (IST)", () => {
  it("reads form dates as Indian time and shows the same value back", () => {
    const d = parseIstInput("2026-12-30T10:00");
    expect(d.toISOString()).toBe("2026-12-30T04:30:00.000Z");
    expect(toIstInput(d)).toBe("2026-12-30T10:00");
    expect(toIstInput(null)).toBe("");
  });

  it("starts the day at midnight in India", () => {
    expect(startOfIstDay(new Date("2026-12-30T18:29:59Z")).toISOString()).toBe("2026-12-29T18:30:00.000Z");
    expect(startOfIstDay(new Date("2026-12-30T18:30:00Z")).toISOString()).toBe("2026-12-30T18:30:00.000Z");
  });

  it("uses the Indian calendar at year and financial-year boundaries", () => {
    expect(istYearMonth(new Date("2026-12-31T19:00:00Z"))).toEqual({ year: 2027, month: 1 });
    expect(istYearMonth(new Date("2027-03-31T19:00:00Z"))).toEqual({ year: 2027, month: 4 });
  });
});
