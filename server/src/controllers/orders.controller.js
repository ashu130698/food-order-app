const { menuItems } = require("../data/menu");
const {
  createOrder,
  deleteOrder,
  getAllOrders,
  getOrder,
  updateOrderStatus,
} = require("../data/store");
const { addStatusClient, publishStatus } = require("../data/statusEvents");
const { simulateStatusProgression } = require("../data/statusSimulator");

const menuById = new Map(menuItems.map((item) => [item.id, item]));

function toCurrency(value) {
  return Number(value.toFixed(2));
}

function normalizeOrderItems(items) {
  return items.map((item) => {
    const menuItem = menuById.get(item.id);
    const quantity = item.quantity;
    const lineTotal = toCurrency(menuItem.price * quantity);

    return {
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      quantity,
      lineTotal,
    };
  });
}

function calculateTotal(items) {
  return toCurrency(items.reduce((sum, item) => sum + item.lineTotal, 0));
}

function listOrders(_request, response) {
  response.json({ orders: getAllOrders() });
}

function placeOrder(request, response) {
  const items = normalizeOrderItems(request.body.items);
  const order = createOrder({
    customer: {
      name: request.body.customer.name.trim(),
      address: request.body.customer.address.trim(),
      phone: request.body.customer.phone.trim(),
    },
    items,
    total: calculateTotal(items),
  });

  simulateStatusProgression(order.id);

  response.status(201).json({ order });
}

function getOrderById(request, response) {
  const order = getOrder(request.params.id);

  if (!order) {
    return response.status(404).json({ error: "Order not found" });
  }

  response.json({ order });
}

function patchOrderStatus(request, response) {
  const updatedOrder = updateOrderStatus(request.params.id, request.body.status);

  if (!updatedOrder) {
    return response.status(404).json({ error: "Order not found" });
  }

  publishStatus(updatedOrder);
  response.json({ order: updatedOrder });
}

function removeOrder(request, response) {
  const wasDeleted = deleteOrder(request.params.id);

  if (!wasDeleted) {
    return response.status(404).json({ error: "Order not found" });
  }

  response.status(204).send();
}

function streamOrderStatus(request, response) {
  const order = getOrder(request.params.id);

  if (!order) {
    return response.status(404).json({ error: "Order not found" });
  }

  response.set({
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
    "Content-Type": "text/event-stream",
  });
  response.flushHeaders?.();

  addStatusClient(order.id, response);
  publishStatus(order);
}

module.exports = {
  getOrderById,
  listOrders,
  patchOrderStatus,
  placeOrder,
  removeOrder,
  streamOrderStatus,
};
