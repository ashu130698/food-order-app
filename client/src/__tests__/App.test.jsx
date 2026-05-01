import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "../App";

const menuItem = {
  id: "pizza-margherita",
  name: "Margherita Pizza",
  description: "Classic tomato, mozzarella, basil, and olive oil.",
  price: 11.99,
  image: "https://example.com/pizza.jpg",
};

function mockFetch() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({
      ok: true,
      headers: {
        get: () => "application/json",
      },
      json: async () => ({ menu: [menuItem] }),
    })),
  );
}

describe("App cart workflow", () => {
  it("increments cart count when an item is added", async () => {
    const user = userEvent.setup();
    mockFetch();

    render(<App />);

    await user.click(await screen.findByRole("button", { name: /add/i }));

    expect(screen.getByLabelText("1 items in cart")).toBeInTheDocument();
  });

  it("updates subtotal when item quantity changes", async () => {
    const user = userEvent.setup();
    mockFetch();

    render(<App />);

    await user.click(await screen.findByRole("button", { name: /add/i }));
    await user.click(screen.getByRole("button", { name: /increase margherita pizza/i }));

    const cart = screen.getByLabelText("Cart");
    expect(within(cart).getByText("$23.98")).toBeInTheDocument();
  });
});
