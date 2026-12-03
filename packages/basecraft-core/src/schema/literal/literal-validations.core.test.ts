import { describe, expect, test } from "vitest";
import { literal } from "./literal.core.js";

describe("literal-validations", () => {
  test("should accept the configured literal", () => {
    const validCases = [
      { literal: "admin", value: "admin" },
      { literal: 42, value: 42 },
      { literal: true, value: true },
      { literal: 0, value: -0 },
      { literal: -0, value: 0 }, //TODO: equal number, y is equal (son dos files q lo usan)
    ];

    validCases.forEach(({ literal: configuredLiteral, value }) => {
      expect(literal(configuredLiteral).isValid(value)).toBe(true);
    });
  });

  test("should reject values that are different from the configured literal", () => {
    const invalidCases = [
      { literal: "admin", value: "user" },
      { literal: 42, value: 41 },
      { literal: true, value: false },
      { literal: "guest", value: undefined },
      { literal: 10, value: null },
      { literal: "active", value: 1 },
      { literal: 42, value: true },
      { literal: "user", value: {} },
      { literal: 10, value: [] },
      { literal: "guest", value: Symbol("guest") },
      { literal: 42, value: NaN },
      { literal: 10, value: Infinity },
      { literal: 42, value: -Infinity },
    ];

    invalidCases.forEach(({ literal: configuredLiteral, value }) => {
      expect(literal(configuredLiteral).isValid(value)).toBe(false);
    });
  });

  test("should accept an absent value when the literal is optional", () => {
    const validator = literal("admin").optional().isValid;

    expect(validator("admin")).toBe(true);
    expect(validator(undefined)).toBe(true);
  });
});
