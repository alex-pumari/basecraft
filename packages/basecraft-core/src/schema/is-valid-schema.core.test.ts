import { describe, expect, test } from "vitest";
import { string } from "./string/string.core.js";
import { isValidSchema } from "./is-valid-schema.core.js";
import { SchemaKind } from "./schema-kind.core.js";

describe("is-valid-schema", () => {
  test("should accept a schema with a validation method", () => {
    expect(isValidSchema(string())).toBe(true);
  });

  test("should accept an optional schema when optionality is not constrained", () => {
    expect(isValidSchema(string().optional())).toBe(true);
  });

  test("should accept an optional schema when it should be optional", () => {
    expect(isValidSchema(string().optional(), { optional: true })).toBe(true);
  });

  test("should reject a required schema when it should be optional", () => {
    expect(isValidSchema(string(), { optional: true })).toBe(false);
  });

  test("should accept a required schema when it should not be optional", () => {
    expect(isValidSchema(string(), { optional: false })).toBe(true);
  });

  test("should reject an optional schema when it should not be optional", () => {
    expect(isValidSchema(string().optional(), { optional: false })).toBe(false);
  });

  test("should reject values without a validation method", () => {
    const invalidSchemas = [
      undefined,
      null,
      "schema-example",
      123,
      true,
      {},
      { _kind: SchemaKind.STRING },
      { _kind: SchemaKind.STRING, isValid: undefined },
      { _kind: SchemaKind.STRING, isValid: "validate" },
    ];

    invalidSchemas.forEach((schema) => {
      expect(isValidSchema(schema)).toBe(false);
    });
  });
});
