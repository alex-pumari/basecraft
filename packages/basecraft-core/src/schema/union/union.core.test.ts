import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { union, UnionSchemas } from "./union.core.js";
import { SchemaKind } from "../schema-kind.core.js";

describe("union", () => {
  test("should throw when the argument is not a non-empty array", () => {
    const invalidUnionInputs = [
      [],
      string(),
      undefined,
      null,
      {},
      "string",
      123,
    ];

    invalidUnionInputs.forEach((input) => {
      expect(() => union(input as never)).toThrow(TypeError);
    });
  });

  test("should throw when at least one schema is invalid", () => {
    const invalidSchemas = [
      {},
      null,
      undefined,
      { _kind: SchemaKind.STRING },
      { _kind: SchemaKind.STRING, isValid: undefined },
      { _kind: SchemaKind.STRING, isValid: null },
      { _kind: SchemaKind.STRING, isValid: "validate" },
      { _kind: SchemaKind.STRING, isValid: {} },
      { _kind: SchemaKind.STRING, isValid: 123 },
      string().optional(),
    ];

    invalidSchemas.forEach((schema) => {
      expect(() =>
        union([string(), schema] as unknown as UnionSchemas),
      ).toThrow(TypeError);
    });
  });
});
