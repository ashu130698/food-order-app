import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrderStatus } from "../components/OrderStatus";

describe("OrderStatus", () => {
  it("renders the correct active step for the current status", () => {
    const { container } = render(<OrderStatus order={{ id: "ord-0001", status: "Preparing" }} />);

    expect(screen.getByRole("heading", { name: "Preparing" })).toBeInTheDocument();
    expect(container.querySelectorAll(".status-step.complete")).toHaveLength(2);
  });
});
