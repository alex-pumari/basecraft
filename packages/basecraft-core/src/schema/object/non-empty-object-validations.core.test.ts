import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { number } from "../number/number.core.js";
import { object } from "./object.core.js";

describe("non-empty-object-validations", () => {
  test("should accept objects containing at least one defined optional property", () => {
    const validator = object({
      name: string().optional(),
      age: number().optional(),
    }).nonEmpty().isValid;

    const validValues = [
      { name: "first-example" },
      { age: 25 },
      { name: "first-example", age: 25 },
      { name: "first-example", age: undefined },
      { name: undefined, age: 25 },
    ];

    validValues.forEach((value) => {
      expect(validator(value)).toBe(true);
    });
  });

  test("should reject objects without defined optional properties", () => {
    const validator = object({
      name: string().optional(),
      age: number().optional(),
    }).nonEmpty().isValid;

    const invalidValues = [
      {},
      { name: undefined },
      { age: undefined },
      { name: undefined, age: undefined },
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });

  test("should reject objects containing invalid optional property values", () => {
    const validator = object({
      name: string().optional(),
      age: number().optional(),
    }).nonEmpty().isValid;

    const invalidValues = [
      { name: 123 },
      { age: "25" },
      { name: null },
      { age: null },
      { name: 123, age: undefined },
      { name: undefined, age: "25" },
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });

  test("should preserve required properties", () => {
    const validator = object({
      name: string(),
      age: number(),
    }).nonEmpty().isValid;

    const validValues = [
      { name: "first-example", age: 25 },
      { name: "second-example", age: 30 },
    ];

    const invalidValues = [
      {},
      { name: "first-example" },
      { age: 25 },
      { name: undefined, age: 25 },
      { name: "first-example", age: undefined },
    ];

    validValues.forEach((value) => {
      expect(validator(value)).toBe(true);
    });

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });

  test("should accept objects containing additional properties when they have at least one defined declared property", () => {
    const validator = object({
      name: string().optional(),
      age: number().optional(),
    }).nonEmpty().isValid;

    const validValues = [
      { name: "first-example", active: true },
      { age: 25, metadata: { source: "test-example" } },
    ];

    validValues.forEach((value) => {
      expect(validator(value)).toBe(true);
    });
  });

  test("should reject objects without any defined declared properties, even when additional properties exist", () => {
    const validator = object({
      name: string().optional(),
      age: number().optional(),
    }).nonEmpty().isValid;

    const invalidValues = [
      { active: true },
      { metadata: { source: "test-example" } },
      { active: true, metadata: { source: "test-example" } },
      { name: undefined, active: true },
      { age: undefined, metadata: { source: "test-example" } },
      { name: undefined, age: undefined, active: true },
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });

  test("should reject objects without defined properties when the schema has no declared properties", () => {
    const validator = object({}).nonEmpty().isValid;

    const invalidValues = [
      {},
      { name: undefined },
      { name: undefined, age: undefined },
    ];

    invalidValues.forEach((value) => {
      expect(validator(value)).toBe(false);
    });
  });

  test("should accept objects containing at least one defined value when the schema has no declared properties", () => {
    const validator = object({}).nonEmpty().isValid;

    const validValues = [
      { name: "first-example" },
      { age: 25 },
      { active: true },
      { name: undefined, age: 25 },
      { name: undefined, active: true },
    ];

    validValues.forEach((value) => {
      expect(validator(value)).toBe(true);
    });
  });
});
