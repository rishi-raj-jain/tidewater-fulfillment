import { expect, test } from "bun:test";
import { formatPrice } from "../src";

test("formatPrice throws for an unsupported currency instead of printing 'undefined'", () => {
  // @ts-expect-error plain JS callers do not get the Currency type check
  expect(() => formatPrice(1500, "CAD")).toThrow(TypeError);
});
