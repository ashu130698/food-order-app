const orders = new Map();
let nextOrderNumber = 1;

function createOrder(orderData) {
  const id = `ord-${String(nextOrderNumber).padStart(4, "0")}`;
  nextOrderNumber += 1;

  const order = {
    id,
    status: "Order Received",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...orderData,
  };

  orders.set(id, order);
  return order;
}

function getAllOrders() {
  return Array.from(orders.values());
}

function getOrder(id) {
  return orders.get(id);
}

function updateOrderStatus(id, status) {
  const order = orders.get(id);

  if (!order) {
    return null;
  }

  const updatedOrder = {
    ...order,
    status,
    updatedAt: new Date().toISOString(),
  };

  orders.set(id, updatedOrder);
  return updatedOrder;
}

function deleteOrder(id) {
  return orders.delete(id);
}

function resetStore() {
  orders.clear();
  nextOrderNumber = 1;
}

module.exports = {
  createOrder,
  deleteOrder,
  getAllOrders,
  getOrder,
  resetStore,
  updateOrderStatus,
};
