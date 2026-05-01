import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MenuList } from "../components/MenuList";

const menuItem = {
  id: "pizza-margherita",
  name: "Margherita Pizza",
  description: "Classic tomato, mozzarella, basil, and olive oil.",
  price: 11.99,
  image: "https://example.com/pizza.jpg",
};

function mockMenuFetch(items = [menuItem]) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({
      ok: true,
      headers: {
        get: () => "application/json",
      },
      json: async () => ({ menu: items }),
    })),
  );
}

describe("MenuList", () => {
  it("renders item name, price, and description", async () => {
    mockMenuFetch();

    render(<MenuList onAddItem={vi.fn()} />);

    expect(await screen.findByText("Margherita Pizza")).toBeInTheDocument();
    expect(screen.getByText("$11.99")).toBeInTheDocument();
    expect(screen.getByText("Classic tomato, mozzarella, basil, and olive oil.")).toBeInTheDocument();
  });

  it("calls onAddItem when the add button is clicked", async () => {
    const user = userEvent.setup();
    const onAddItem = vi.fn();
    mockMenuFetch();

    render(<MenuList onAddItem={onAddItem} />);

    await user.click(await screen.findByRole("button", { name: /add/i }));

    expect(onAddItem).toHaveBeenCalledWith(menuItem);
  });
});
