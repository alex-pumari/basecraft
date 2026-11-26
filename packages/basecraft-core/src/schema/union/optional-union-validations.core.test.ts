import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { number } from "../number/number.core.js";
import { union } from "./union.core.js";

describe("optional-union-validations", () => {
  describe("optional union", () => {
    const validator = union([
      string(),
      number(),
    ]).optional().isValid;

    test("should accept when the value matches any of the defined schemas or is omitted", () => {
      const validValues = [
        "value-example",
        "hello",
        "123",
        "",
        0,
        1,
        -1,
        3.14,
        undefined,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });
    });

    test("should reject when the value does not match any of the defined schemas", () => {
      const invalidValues = [
        null,
        NaN,
        Infinity,
        -Infinity,
        Symbol("symbol-example"),
        {},
        { field: "value-example" },
        [],
        ["item-example"],
        true,
        false,
      ];

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("union with optional schemas", () => {
    const validator = union([
      string().optional(),
      number(),
    ]).isValid;

    test("should accept when the value matches any of the defined schemas or is omitted", () => {
      const validValues = [
        "value-example",
        "hello",
        "123",
        "",
        0,
        1,
        -1,
        3.14,
        undefined,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });
    });

    test("should reject when the value does not match any of the defined schemas", () => {
      const invalidValues = [
        null,
        NaN,
        Infinity,
        -Infinity,
        Symbol("symbol-example"),
        {},
        { field: "value-example" },
        [],
        ["item-example"],
        true,
        false,
      ];

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });
});