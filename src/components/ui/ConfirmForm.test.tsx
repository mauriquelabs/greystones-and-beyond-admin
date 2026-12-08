import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ConfirmForm } from "@/components/ui/ConfirmForm";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ConfirmForm", () => {
  it("blocks submit when the user cancels the confirm dialog", async () => {
    const user = userEvent.setup();
    const action = vi.fn();
    vi.spyOn(window, "confirm").mockReturnValue(false);

    render(
      <ConfirmForm action={action} message="Delete this?">
        <button type="submit">Delete</button>
      </ConfirmForm>,
    );

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(window.confirm).toHaveBeenCalledWith("Delete this?");
    expect(action).not.toHaveBeenCalled();
  });
});
