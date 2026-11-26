import { describe, expect, test } from "vitest";
import { string } from "../string/string.core.js";
import { array } from "../array/array.core.js";
import { number } from "../number/number.core.js";
import { object } from "../object/object.core.js";
import { boolean } from "../boolean/boolean.core.js";
import { union } from "./union.core.js";

describe("union-combined-validations", () => {
  describe("object schemas", () => {
    test("should validate objects that satisfy at least one object schema", () => {
      const validator = union([
        object({ name: string().min(1) }),
        object({ age: number().int() }),
      ]).isValid;

      const validValues = [
        { name: "first-example" },
        { age: 25 },
        { name: "first-example", age: 25 },
      ];

      const invalidValues = [
        { name: 1 },
        { name: "" },
        { age: 0.9 },
        { age: "25" },
        { name: null },
        { age: null },
        null,
        [],
        () => {},
        "first-example",
        25,
        true,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should validate objects when their properties satisfy the corresponding schemas", () => {
      const validator = union([
        object({
          name: string().min(1),
          active: boolean(),
        }),
        object({
          age: number().int().gte(18),
          tags: array(string()).min(1),
        }),
      ]).isValid;

      const validValues = [
        { name: "first-example", active: true },
        { age: 25, tags: ["first-tag"] },
      ];

      const invalidValues = [
        { name: 1, active: true },
        { age: 25, tags: [] },
        { name: "first-example", active: "true" },
        { age: 19.1, tags: ["first-tag"] },
        { name: "", active: true },
        { age: 25, tags: [] },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("union inside objects", () => {
    test("should validate object properties that satisfy any union schema", () => {
      const validator = object({
        value: union([string(), number()]),
      }).isValid;

      const validValues = [
        { value: "first-example" },
        { value: 25 },
      ];

      const invalidValues = [
        {},
        { value: undefined },
        { value: null },
        { value: true },
        { value: [] },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should validate missing or undefined properties when the union is optional", () => {
      const validator = object({
        value: union([string(), number()]).optional(),
      }).isValid;

      const validValues = [
        {},
        { value: undefined },
        { value: "first-example" },
        { value: 25 },
      ];

      const invalidValues = [
        { value: null },
        { value: true },
        { value: [] },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should accept properties when one of the union schemas is optional", () => {
      const validator = object({
        value: union([
          string().optional(),
          number(),
        ]),
      }).isValid;

      const validValues = [
        { value: undefined },
        { value: "first-example" },
        { value: 25 },
      ];

      const invalidValues = [
        { value: null },
        { value: true },
        { value: [] },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("union inside arrays", () => {
    test("should validate arrays containing values that match a union", () => {
      const validator = array(
        union([string().min(1), number().gt(1)]),
      ).min(1).isValid;

      const validValues = [
        ["first-example"],
        [25],
        ["first-example", 25, "second-example"],
      ];

      const invalidValues = [
        [],
        [1],
        [""],
        [true],
        [null],
        [undefined],
        [{}],
        ["first-example", true],
        [25, "second-example", null],
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should accept missing values in array items when the union is optional", () => {
      const validator = array(
        union([string(), number()]).optional(),
      ).min(1).isValid;

      const validValues = [
        [undefined],
        ["first-example"],
        [25],
        ["first-example", 25],
      ];

      const invalidValues = [
        undefined,
        [],
        [null],
        [true],
        ["first-example", {}],
        [25, false],
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("nested unions", () => {
    test("should accept values matching any schema in nested unions", () => {
      const validator = union([
        string(),
        union([number(), boolean()]),
      ]).isValid;

      const validValues = [
        "first-example",
        25,
        true,
        false,
      ];

      const invalidValues = [
        null,
        undefined,
        {},
        [],
        NaN,
        Infinity,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should accept values when the nested union is optional", () => {
      const validator = union([
        string(),
        union([number(), boolean()]).optional(),
      ]).isValid;

      const validValues = [
        undefined,
        "first-example",
        25,
        true,
        false,
      ];

      const invalidValues = [
        null,
        {},
        [],
        NaN,
        Infinity,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should accept values when one of the nested union alternatives is optional", () => {
      const validator = union([
        string(),
        union([
          number().optional(),
          boolean(),
        ]),
      ]).isValid;

      const validValues = [
        undefined,
        "first-example",
        25,
        true,
        false,
      ];

      const invalidValues = [
        null,
        {},
        [],
        NaN,
        Infinity,
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("union with strict and non-empty object schemas", () => {
    test("should validate objects matching any strict object schema", () => {
      const validator = union([
        object({ name: string() }).strict(),
        object({ age: number() }).strict(),
      ]).isValid;

      const validValues = [
        { name: "first-example" },
        { age: 25 },
      ];

      const invalidValues = [
        { name: "first-example", age: 25 },
        { name: "first-example", extra: true },
        { name: "first-example", extra: undefined },
        { age: 25, extra: true },
        { name: 1, age: 25 },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should validate objects when one union schema is strict and the other is not", () => {
      const validator = union([
        object({ name: string().min(1) }).strict(),
        object({ name: string().min(1) }),
      ]).isValid;

      const validValues = [
        { name: "first-example" },
        { name: "first-example", extra: true },
        { name: "first-example", age: 25 },
      ];

      const invalidValues = [
        { name: 1 },
        { name: null },
        { name: "" },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should validate objects when one union schema is non-empty and the other is regular", () => {
      const validator = union([
        object({ name: string() }).nonEmpty(),
        object({ name: string().optional() }),
      ]).isValid;

      const validValues = [
        {},
        { name: undefined },
        { name: "first-example" },
      ];

      const invalidValues = [
        { name: null },
        { name: 25 },
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });

  describe("complex compositions", () => {
    test("should validate arrays containing objects with different structures", () => {
      const validator = array(
        union([
          object({
            type: string().in(["exercise"]),
            requirements: array(string()).min(1),
          }).strict(),
          object({
            type: string().in(["rest"]),
            durationSeconds: number().gt(5),
          }),
        ]),
      ).isValid;

      const validValues = [
        [],
        [
          {
            type: "exercise",
            requirements: ["first-requirement"],
          },
          {
            type: "rest",
            durationSeconds: 60,
          },
        ],
      ];

      const invalidValues = [
        [{ type: "exercise", requirements: [1] }],
        [{ type: "rest", durationSeconds: "60" }],
        [{ type: "exercise", durationSeconds: 60 }],
        [{ type: "rest", requirements: ["first-requirement"] }],
        [{ type: "unknown" }],
        [{
          type: "exercise",
          requirements: ["first-requirement"],
          durationSeconds: "invalid",
        }],
        [{ type: "", requirements: ["first-requirement"] }],
        [{ type: "exercise", requirements: [] }],
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });

    test("should validate optional unions inside strict objects contained in arrays", () => {
      const validator = array(
        object({
          name: string(),
          value: union([string(), number()]).optional(),
        }).strict(),
      ).isValid;

      const validValues = [
        [],
        [{ name: "first-example" }],
        [{ name: "first-example", value: undefined }],
        [{ name: "first-example", value: "first-value" }],
        [{ name: "first-example", value: 25 }],
      ];

      const invalidValues = [
        [{ name: "first-example", extra: undefined }],
        [{ name: "first-example", value: true }],
        [{ name: 1 }],
        [{ name: "first-example", value: null }],
      ];

      validValues.forEach((value) => {
        expect(validator(value)).toBe(true);
      });

      invalidValues.forEach((value) => {
        expect(validator(value)).toBe(false);
      });
    });
  });
});