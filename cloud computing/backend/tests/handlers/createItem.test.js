const { createItem } = require("../../lambda/handlers/createItem");

describe("Create Item Handler", () => {
  test("returns 201 for valid payload", async () => {
    const event = {
      body: JSON.stringify({
        name: "Test Item",
        price: 100
      }),
      headers: {},
      requestContext: {}
    };

    const response = await createItem(event);
    expect(response.statusCode).toBe(201);
  });
});
