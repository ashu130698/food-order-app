import { Check } from "lucide-react";
import { useOrderStatus } from "../hooks/useOrderStatus";

export const ORDER_STEPS = ["Order Received", "Preparing", "Out for Delivery", "Delivered"];

export function OrderStatus({ order }) {
  const liveStatus = useOrderStatus(order?.id, order?.status);

  if (!order) {
    return null;
  }

  const activeIndex = Math.max(0, ORDER_STEPS.indexOf(liveStatus));

  return (
    <section className="status-panel" aria-label="Order status">
      <div className="panel-heading">
        <div>
          <span className="section-kicker">Order {order.id}</span>
          <h2>{liveStatus}</h2>
        </div>
      </div>
      <div className="status-steps">
        {ORDER_STEPS.map((step, index) => {
          const isComplete = index <= activeIndex;

          return (
            <div className={`status-step ${isComplete ? "complete" : ""}`} key={step}>
              <span>
                {isComplete ? <Check size={15} aria-hidden="true" /> : index + 1}
              </span>
              <p>{step}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
