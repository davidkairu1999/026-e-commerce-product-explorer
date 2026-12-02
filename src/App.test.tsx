import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { CART_KEY } from "./cart";
beforeEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});
describe("storefront interactions", () => {
  it("paginates and resets pagination when filtering", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(
      screen.getByRole("button", { name: "View Analog desk clock details" }),
    ).toBeVisible();
    await user.type(screen.getByRole("searchbox"), "mug");
    expect(
      screen.getByRole("button", { name: "View Loop ceramic mug details" }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
  it("updates the persistent cart and exact quantity count", async () => {
    render(<App />);
    const user = userEvent.setup();
    await user.click(
      screen.getAllByRole("button", { name: "Add to demo bag" })[1],
    );
    expect(
      screen.getByRole("button", { name: "Open demo bag, 1 items" }),
    ).toBeVisible();
    expect(JSON.parse(localStorage.getItem(CART_KEY) ?? "").items).toEqual([
      { productId: "obj-002", quantity: 1 },
    ]);
  });
  it("shows helpful validation and empty recovery", async () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Minimum"), {
      target: { value: "80" },
    });
    fireEvent.change(screen.getByLabelText("Maximum"), {
      target: { value: "20" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Minimum");
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Reset all filters" }));
    expect(
      screen.getByRole("button", { name: "View Arc table lamp details" }),
    ).toBeVisible();
  });
  it("reports failed writes but keeps current cart in memory", async () => {
    render(<App />);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Quota");
    });
    await userEvent
      .setup()
      .click(screen.getAllByRole("button", { name: "Add to demo bag" })[0]);
    expect(screen.getByRole("alert")).toHaveTextContent("could not be saved");
    expect(
      screen.getByRole("button", { name: "Open demo bag, 1 items" }),
    ).toBeVisible();
  });
  it("preserves unreadable saved data until an explicit reset is confirmed", async () => {
    localStorage.setItem(CART_KEY, "broken");
    render(<App />);
    expect(
      screen.getAllByRole("button", { name: "Add to demo bag" })[0],
    ).toBeDisabled();
    vi.spyOn(window, "confirm").mockReturnValue(false);
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Start fresh cart" }));
    expect(localStorage.getItem(CART_KEY)).toBe("broken");
    vi.mocked(window.confirm).mockReturnValue(true);
    await userEvent
      .setup()
      .click(screen.getByRole("button", { name: "Start fresh cart" }));
    expect(JSON.parse(localStorage.getItem(CART_KEY) ?? "").items).toEqual([]);
  });
});
