import { describe, expect, it } from "vitest";

import { safeNextPath } from "@/lib/safe-next-path";

describe("safeNextPath", () => {
  it("defaults empty or missing values to /events", () => {
    expect(safeNextPath(undefined)).toBe("/events");
    expect(safeNextPath(null)).toBe("/events");
    expect(safeNextPath("")).toBe("/events");
    expect(safeNextPath("   ")).toBe("/events");
  });

  it("allows relative same-origin paths", () => {
    expect(safeNextPath("/venues")).toBe("/venues");
    expect(safeNextPath("/events/abc?tab=tickets")).toBe(
      "/events/abc?tab=tickets",
    );
  });

  it("rejects open redirects", () => {
    expect(safeNextPath("//evil.example")).toBe("/events");
    expect(safeNextPath("https://evil.example")).toBe("/events");
    expect(safeNextPath("/\\evil.example")).toBe("/events");
    expect(safeNextPath("events")).toBe("/events");
  });

  it("rejects the login page to avoid loops", () => {
    expect(safeNextPath("/login")).toBe("/events");
    expect(safeNextPath("/login?next=/venues")).toBe("/events");
  });
});
