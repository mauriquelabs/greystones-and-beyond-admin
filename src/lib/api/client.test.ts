import { describe, expect, it } from "vitest";

import { formatApiError, messageFromBody } from "@/lib/api/client";

describe("messageFromBody", () => {
  it("reads FastAPI-style detail strings and arrays", () => {
    expect(messageFromBody({ detail: "Nope" })).toBe("Nope");
    expect(
      messageFromBody({
        detail: [{ msg: "title required" }, { msg: "slug taken" }],
      }),
    ).toBe("title required slug taken");
  });

  it("falls back to message or plain strings", () => {
    expect(messageFromBody({ message: "Bad gateway" })).toBe("Bad gateway");
    expect(messageFromBody("raw failure")).toBe("raw failure");
    expect(messageFromBody(null)).toBeNull();
  });
});

describe("formatApiError", () => {
  it("prefers API body messages", () => {
    expect(
      formatApiError({ ok: false, status: 400, body: { detail: "Invalid" } }),
    ).toBe("Invalid");
  });

  it("maps common status codes when the body is empty", () => {
    expect(formatApiError({ ok: false, status: 0, body: null })).toContain(
      "API_URL",
    );
    expect(formatApiError({ ok: false, status: 401, body: null })).toContain(
      "session expired",
    );
    expect(formatApiError({ ok: false, status: 403, body: null })).toContain(
      "permission",
    );
    expect(formatApiError({ ok: false, status: 404, body: null })).toContain(
      "not found",
    );
    expect(formatApiError({ ok: false, status: 409, body: null })).toContain(
      "conflicts",
    );
    expect(formatApiError({ ok: false, status: 500, body: null })).toContain(
      "Something went wrong",
    );
  });
});
