const request = require("supertest");
const app = require("../src/app");
const { resetStore } = require("../src/data/store");

const validOrderPayload = {
  customer: {
    name: "Asha Sharma",
    address: "22 Market Street",
    phone: "9876543210",
  },
  items: [
    {
      id: "pizza-margherita",
      quantity: 2,
    },
    {
      id: "chocolate-brownie",
      quantity: 1,
    },
  ],
};

beforeEach(() => {
  resetStore();
});

describe("orders API", () => {
  it("creates an order from a valid payload", async () => {
    const response = await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    expect(response.body.order).toEqual(
      expect.objectContaining({
        id: "ord-0001",
        status: "Order Received",
        total: 29.48,
        customer: validOrderPayload.customer,
      }),
    );
    expect(response.body.order.items).toHaveLength(2);
  });

  it("rejects an order with a missing customer name", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        ...validOrderPayload,
        customer: { ...validOrderPayload.customer, name: "" },
      })
      .expect(400);

    expect(response.body.error).toBe("Invalid order payload");
    expect(response.body.details).toContain("customer.name is required");
  });

  it("rejects an order with no items", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({ ...validOrderPayload, items: [] })
      .expect(400);

    expect(response.body.details).toContain("items must contain at least one item");
  });

  it("rejects an order with an invalid phone number", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        ...validOrderPayload,
        customer: { ...validOrderPayload.customer, phone: "555" },
      })
      .expect(400);

    expect(response.body.details).toContain("customer.phone must be a 10-digit number");
  });

  it("rejects an order with an unknown menu item", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({
        ...validOrderPayload,
        items: [{ id: "not-real", quantity: 1 }],
      })
      .expect(400);

    expect(response.body.details).toContain("items[0].id must match a menu item");
  });

  it("lists created orders", async () => {
    await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    const response = await request(app).get("/api/orders").expect(200);

    expect(response.body.orders).toHaveLength(1);
    expect(response.body.orders[0].id).toBe("ord-0001");
  });

  it("returns an existing order by id", async () => {
    const created = await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    const response = await request(app).get(`/api/orders/${created.body.order.id}`).expect(200);

    expect(response.body.order.id).toBe(created.body.order.id);
  });

  it("returns 404 for an unknown order", async () => {
    const response = await request(app).get("/api/orders/ord-9999").expect(404);

    expect(response.body.error).toBe("Order not found");
  });

  it("updates an order status", async () => {
    const created = await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    const response = await request(app)
      .patch(`/api/orders/${created.body.order.id}/status`)
      .send({ status: "Preparing" })
      .expect(200);

    expect(response.body.order.status).toBe("Preparing");
  });

  it("rejects an invalid order status", async () => {
    const created = await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    const response = await request(app)
      .patch(`/api/orders/${created.body.order.id}/status`)
      .send({ status: "Flying" })
      .expect(400);

    expect(response.body.error).toBe("Invalid order status");
  });

  it("deletes an order", async () => {
    const created = await request(app).post("/api/orders").send(validOrderPayload).expect(201);

    await request(app).delete(`/api/orders/${created.body.order.id}`).expect(204);
    await request(app).get(`/api/orders/${created.body.order.id}`).expect(404);
  });
});
