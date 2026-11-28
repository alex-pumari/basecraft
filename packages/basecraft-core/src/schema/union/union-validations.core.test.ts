import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { number } from "../number/number.core.js";
import { boolean } from "../boolean/boolean.core.js";
import { union, UnionSchemas } from "./union.core.js";

describe("union-validations", () => {
  const validator = union([string(), number(), boolean()]).isValid;

  test("should validate values when a single schema is provided", () => {
    const schema = union([string()] as unknown as UnionSchemas);

    const validValues = ["hello", ""];
    const invalidValues = [123, true, null, undefined, {}, []];

    validValues.forEach((value) => {
      expect(schema.isValid(value)).toBe(true);
    });

    invalidValues.forEach((value) => {
      expect(schema.isValid(value)).toBe(false);
    });
  });

  test("should accept when the value matches any of the defined types", () => {
    const validValues = [
      "value-example",
      "hello",
      "123",
      "",
      0,
      1,
      -1,
      3.14,
      true,
      false,
    ];

    validValues.forEach((value) => {
      expect(validator(value)).toBe(true);
    });
  });

  test("should reject when the value does not match any of the defined types", () => {
    const invalidValues = [
      undefined,
      null,
      NaN,
      Infinity,
      -Infinity,
      Symbol("symbol-example"),
      {},
      { field: "value-example" },
      [],
      ["item-example"],
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });
});
