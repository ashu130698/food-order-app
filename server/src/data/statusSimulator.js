const { getOrder, updateOrderStatus } = require("./store");
const { publishStatus } = require("./statusEvents");

const ORDER_STATUSES = ["Order Received", "Preparing", "Out for Delivery", "Delivered"];
const STATUS_DELAYS_MS = [
  { status: "Preparing", delay: 10000 },
  { status: "Out for Delivery", delay: 25000 },
  { status: "Delivered", delay: 45000 },
];

function canProgress(currentStatus, nextStatus) {
  const currentIndex = ORDER_STATUSES.indexOf(currentStatus);
  const nextIndex = ORDER_STATUSES.indexOf(nextStatus);

  return currentIndex !== -1 && nextIndex > currentIndex;
}

function simulateStatusProgression(orderId) {
  if (process.env.NODE_ENV === "test") {
    return;
  }

  for (const step of STATUS_DELAYS_MS) {
    setTimeout(() => {
      const order = getOrder(orderId);

      if (!order || !canProgress(order.status, step.status)) {
        return;
      }

      const updatedOrder = updateOrderStatus(orderId, step.status);
      publishStatus(updatedOrder);
    }, step.delay);
  }
}

module.exports = { ORDER_STATUSES, simulateStatusProgression };
