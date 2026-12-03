import { BaseSchema, InferShape, ObjectSchema } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { isValidSchema } from "../is-valid-schema.core.js";
import { passesAllRules } from "../../util/passes-all-rules.core.js";
import { appendRule } from "../../util/append-rule.core.js";
import { SchemaKind } from "../schema-kind.core.js";
import { isObject } from "../../util/is-object.core.js";

type UnknownShape = Record<string, BaseSchema<unknown>>;
type ObjectShape<Object extends object> = ObjectSchema<Object>["shape"];
type ObjectRule = (value: Record<string, unknown>) => boolean;

function strictRule(keys: readonly string[]): ObjectRule { //Mover las rules aparte
  return (value) => Object.keys(value).every((key) => keys.includes(key));
}

function nonEmptyRule(keys: readonly string[]): ObjectRule {
  return (value) => {
    const allObjectKeys = Object.keys(value);
    const relevantKeys = keys.length > 0 ? keys : allObjectKeys;

    return relevantKeys.some((key) => value[key] !== undefined);
  };
}

function createObjectSchema<Object extends object>(
  shape: UnknownShape,
  rules: readonly ObjectRule[] = [],
): ObjectSchema<Object> {
  if (!isObject(shape)) {
    throw new TypeError();
  }

  const keys = Object.keys(shape);

  const shapeEntries = Object.entries(shape).map(([key, schema]) => {
    if (!isValidSchema(schema)) {
      throw new TypeError();
    }

    return [key, schema] as const;
  });

  const createSchemaWithRule = (rule: ObjectRule) =>
    createObjectSchema<Object>(shape, appendRule(rules, rule));

  const schema: ObjectSchema<Object> = {
    _kind: SchemaKind.OBJECT,
    shape: shape as ObjectShape<Object>,
    isValid: (input: unknown): input is Object => {
      if (!isObject(input)) {
        return false;
      }

      const object = input as Record<string, unknown>;

      const passesShapeValidation = shapeEntries.every(([key, schema]) =>
        schema.isValid(object[key]),
      );

      return passesShapeValidation && passesAllRules(object, rules);
    },
    strict: () => createSchemaWithRule(strictRule(keys)),
    nonEmpty: () => createSchemaWithRule(nonEmptyRule(keys)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}

export function object<const CustomShape extends UnknownShape>(
  shape: CustomShape,
): ObjectSchema<InferShape<CustomShape>> {
  return createObjectSchema<InferShape<CustomShape>>(shape);
}
