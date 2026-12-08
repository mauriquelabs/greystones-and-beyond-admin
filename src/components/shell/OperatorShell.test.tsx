import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { OperatorShell } from "@/components/shell/OperatorShell";
import type { User } from "@/lib/types";

vi.mock("@/app/actions/auth", () => ({
  logoutAction: vi.fn(),
}));

const user: User = {
  id: "1",
  email: "ops@example.com",
  name: "Ops User",
  phone: null,
  roles: ["operator"],
  locale: "en-IE",
  marketing_opt_in: false,
  email_verified_at: null,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

afterEach(() => {
  cleanup();
  document.body.style.overflow = "";
});

describe("OperatorShell mobile navigation", () => {
  it("opens and closes the drawer from the menu toggle", async () => {
    const events = userEvent.setup();

    render(
      <OperatorShell user={user} title="Events" pathname="/events">
        <p>Content</p>
      </OperatorShell>,
    );

    const toggle = screen.getByRole("button", { name: "Open navigation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await events.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAccessibleName("Close navigation");
    expect(document.body.style.overflow).toBe("hidden");

    await events.click(screen.getByRole("button", { name: "Close menu" }));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAccessibleName("Open navigation");
    expect(document.body.style.overflow).toBe("");
  });
});
