import { describe, expect, test } from "vitest";
import { isObject } from "./is-object.core.js";

describe("is-object", () => {
  test("should accept objects", () => {
    const validValues = [
      {},
      { name: "John" },
      { age: 25 },
      { nested: { value: true } },
      new Date(),
      new Map(),
      new Set(),
      new Error(),
      Object.create(null),
    ];

    validValues.forEach((value) => {
      expect(isObject(value)).toBe(true);
    });
  });

  test("should reject values that are not objects", () => {
    const invalidValues = [
      undefined,
      null,
      "string",
      "",
      0,
      1,
      NaN,
      true,
      false,
      Symbol("object"),
      [],
      [1, 2, 3],
      () => {},
      (input: string) => input,
    ];

    invalidValues.forEach((value) => {
      expect(isObject(value)).toBe(false);
    });
  });
});
