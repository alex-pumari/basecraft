import { describe, expect, test } from "vitest";
import { literal } from "./literal.core.js";

describe("literal", () => {
  test("should accept finite numbers, strings and booleans", () => {
    const validValues = [
      "admin",
      "",
      42,
      0,
      -42,
      true,
      false,
    ];

    validValues.forEach((value) => {
      expect(() => literal(value)).not.toThrow();
    });
  });

  test("should throw when the value is a non-finite number", () => {
    const invalidValues = [
      NaN,
      Infinity,
      -Infinity,
    ];

    invalidValues.forEach((value) => {
      expect(() => literal(value)).toThrow(TypeError);
    });
  });

  test("should throw when the value is not a supported primitive", () => {
    const invalidValues = [
      undefined,
      null,
      {},
      [],
      Symbol("identifier"),
      BigInt(42),
      () => {},
    ];

    invalidValues.forEach((value) => {
      expect(() => literal(value as never)).toThrow(TypeError);
    });
  });
});
