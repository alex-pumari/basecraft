import { describe, expect, test } from "vitest";
import { isPrimitive } from "./is-primitive.core.js";

describe("is-primitive", () => {
  test("should accept strings, numbers and booleans", () => {
    const validInputs = ["hello", 42, 0, -42, false, true];

    validInputs.forEach((input) => {
      expect(isPrimitive(input)).toBe(true);
    });
  });

  test("should reject big integers, symbols and undefined values", () => {
    const invalidInputs = [
      BigInt(42),
      Symbol("identifier"),
      undefined,
    ];

    invalidInputs.forEach((input) => {
      expect(isPrimitive(input)).toBe(false);
    });
  });

  test("should reject null values, objects, arrays and functions", () => {
    const invalidInputs = [
      null,
      {},
      [],
      () => {},
    ];

    invalidInputs.forEach((input) => {
      expect(isPrimitive(input)).toBe(false);
    });
  });
});