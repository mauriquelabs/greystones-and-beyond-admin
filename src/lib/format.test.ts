import { describe, expect, it } from "vitest";

import { formatEuro, titleCase, wallTimeToIso } from "@/lib/format";

describe("format helpers", () => {
  it("formats euro cents", () => {
    expect(formatEuro(1250)).toContain("12.50");
  });

  it("title-cases snake case", () => {
    expect(titleCase("pending_payment")).toBe("Pending Payment");
  });

  it("converts Dublin wall time to an aware ISO string", () => {
    const iso = wallTimeToIso("2026-01-15T14:30");
    expect(iso).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    const roundTrip = new Date(iso);
    const dublinHour = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Dublin",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(roundTrip);
    expect(dublinHour).toBe("14:30");
  });
});
