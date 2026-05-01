const request = require("supertest");
const app = require("../src/app");

describe("menu API", () => {
  it("returns menu items with required display fields", async () => {
    const response = await request(app).get("/api/menu").expect(200);

    expect(response.body.menu).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          description: expect.any(String),
          price: expect.any(Number),
          image: expect.any(String),
        }),
      ]),
    );
  });
});
