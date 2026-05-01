const clientsByOrderId = new Map();

function addStatusClient(orderId, response) {
  if (!clientsByOrderId.has(orderId)) {
    clientsByOrderId.set(orderId, new Set());
  }

  clientsByOrderId.get(orderId).add(response);

  response.on("close", () => {
    const clients = clientsByOrderId.get(orderId);
    if (!clients) {
      return;
    }

    clients.delete(response);

    if (clients.size === 0) {
      clientsByOrderId.delete(orderId);
    }
  });
}

function publishStatus(order) {
  const clients = clientsByOrderId.get(order.id);

  if (!clients) {
    return;
  }

  const payload = `data: ${JSON.stringify({
    orderId: order.id,
    status: order.status,
    updatedAt: order.updatedAt,
  })}\n\n`;

  for (const client of clients) {
    client.write(payload);
  }
}

function resetStatusClients() {
  clientsByOrderId.clear();
}

module.exports = { addStatusClient, publishStatus, resetStatusClients };
