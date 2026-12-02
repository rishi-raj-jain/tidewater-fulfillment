import { expect, test } from "bun:test";
import { parseOrder } from "../src";

test("accepts a US ZIP+4 postal code", () => {
  const order = parseOrder({
    id: "ord_77k1",
    email: "buyer@example.com",
    items: [{ sku: "TOTE-NAVY", quantity: 1, unitPriceCents: 2400 }],
    shippingAddress: {
      name: "Test Buyer",
      line1: "200 Harbor St",
      city: "Portland",
      postalCode: "97201-1234",
      country: "US",
    },
  });
  expect(order.shippingAddress.postalCode).toBe("97201-1234");
});
