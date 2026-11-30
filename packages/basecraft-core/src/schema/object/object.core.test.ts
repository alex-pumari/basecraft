import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { object } from "./object.core.js";
import { SchemaKind } from "../schema-kind.core.js";

describe("object", () => {
  test("should throw when the shape is not a valid object", () => {
    const invalidShapes = [null, undefined, [], "string", 123];

    invalidShapes.forEach((shape) => {
      expect(() => object(shape as never)).toThrow(TypeError);
    });
  });

  test("should throw when at least one schema in the shape is invalid", () => {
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
    ];

    invalidSchemas.forEach((schema) => {
      expect(() => object({ name: schema } as never)).toThrow(TypeError);
    });
  });

  test("should throw when a nested shape contains an invalid schema", () => {
    const invalidNestedShapes = [
      { name: {} },
      { name: null },
      { name: undefined },
      { name: { _kind: SchemaKind.STRING, isValid: "validate" } },
      {
        name: {
          _kind: SchemaKind.OBJECT,
          shape: { age: 1 },
          isValid: () => true,
        },
      },
    ];

    invalidNestedShapes.forEach((nestedShape) => {
      expect(() => object({ user: nestedShape } as never)).toThrow(TypeError);
    });
  });
});
