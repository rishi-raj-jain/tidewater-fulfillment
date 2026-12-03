import { expect, test } from "bun:test";
import { parseDuration } from "../src/duration";

test("issue #13: parseDuration accepts a space between components", () => {
  expect(parseDuration("1h 30m")).toBe(5_400_000);
  expect(parseDuration("1h30m")).toBe(5_400_000);
});
