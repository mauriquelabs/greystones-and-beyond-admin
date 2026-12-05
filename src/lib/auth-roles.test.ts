import { describe, expect, it } from "vitest";

import { canManageAccounts, canPublish } from "@/lib/roles";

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

describe("manage accounts roles", () => {
  it("allows admin only", () => {
    expect(canManageAccounts(["admin"])).toBe(true);
    expect(canManageAccounts(["operator", "admin"])).toBe(true);
  });

  it("rejects operator alone", () => {
    expect(canManageAccounts(["operator"])).toBe(false);
    expect(canManageAccounts(["practitioner"])).toBe(false);
  });
});
