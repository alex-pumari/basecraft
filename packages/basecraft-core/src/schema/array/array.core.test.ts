import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { array } from "./array.core.js";
import { SchemaKind } from "../schema-kind.core.js";

describe("array", () => {
  test("should throw when the item schema is not a valid schema", () => {
    const invalidItemSchemas = [
      null,
      {},
      { _kind: SchemaKind.STRING },
      { _kind: SchemaKind.STRING, isValid: undefined },
      { _kind: SchemaKind.STRING, isValid: "validate" },
    ];

    invalidItemSchemas.forEach((itemSchema) => {
      expect(() => array(itemSchema as never)).toThrow(TypeError);
    });
  });

  test("should throw when the item schema is optional", () => {
    expect(() => array(string().optional() as never)).toThrow(TypeError);
  });
});
