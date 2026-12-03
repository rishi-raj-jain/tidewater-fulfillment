import { expect, test } from "bun:test";
import { parseOrder } from "../src";

const baseOrder = {
  id: "ord_8f2k1",
  email: "sam@example.com",
  items: [{ sku: "TOTE-NAVY", quantity: 2, unitPriceCents: 2400 }],
  shippingAddress: {
    name: "Sam Rivera",
    line1: "200 Harbor St",
    city: "Portland",
    postalCode: "97201",
    country: "US",
  },
};

test("rejects a whitespace-only shipping name", () => {
  expect(() =>
    parseOrder({
      ...baseOrder,
      shippingAddress: { ...baseOrder.shippingAddress, name: "   " },
    }),
  ).toThrow();
});
