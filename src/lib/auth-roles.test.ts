import { describe, expect, it } from "vitest";

import { PUBLISH_ROLES } from "@/lib/constants";

function canPublish(roles: string[]): boolean {
  return roles.some((role) => PUBLISH_ROLES.has(role));
}

describe("publish roles", () => {
  it("allows operator and admin", () => {
    expect(canPublish(["operator"])).toBe(true);
    expect(canPublish(["admin"])).toBe(true);
    expect(canPublish(["member", "admin"])).toBe(true);
  });

  it("rejects practitioner and member alone", () => {
    expect(canPublish(["practitioner"])).toBe(false);
    expect(canPublish(["member", "business"])).toBe(false);
  });
});
