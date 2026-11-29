import { describe, expect, test } from "vitest";
import { string } from "./string.core.js";

describe("string-comparison-validations", () => {
  test("should accept values equal to the target", () => {
    const validator = string().equal("hello").isValid;

    expect(validator("hello")).toBe(true);
  });

  test("should reject values different from the target", () => {
    const validator = string().equal("hello").isValid;

    const invalidValues = [
      "Hello",
      "HELLO",
      "world",
      "",
      "hello ",
      " hello",
      10,
      null,
      undefined,
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });
});
