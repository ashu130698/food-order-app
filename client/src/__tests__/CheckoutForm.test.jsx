import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CheckoutForm } from "../components/CheckoutForm";

const cartItems = [
  {
    item: {
      id: "pizza-margherita",
      name: "Margherita Pizza",
      price: 11.99,
    },
    quantity: 1,
  },
];

describe("CheckoutForm", () => {
  it("shows an error on empty name submission", async () => {
    const user = userEvent.setup();

    render(<CheckoutForm cartItems={cartItems} onClearCart={vi.fn()} onOrderPlaced={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /place order/i }));

    expect(screen.getByRole("alert")).toHaveTextContent("Name is required.");
  });
});
