import {
  ArraySchema,
  BaseSchema,
  InferSchema,
  NonOptionalSchema,
} from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { isValidSchema } from "../is-valid-schema.core.js";
import { isDeepEqual } from "../../util/is-deep-equal.core.js";
import { appendRule } from "../../util/append-rule.core.js";
import { passesAllRules } from "../../util/passes-all-rules.core.js";
import { minLengthRule } from "../../util/min-length-rule.core.js";
import { maxLengthRule } from "../../util/max-length-rule.core.js";
import { SchemaKind } from "../schema-kind.core.js";

type ArrayRule = (value: unknown[]) => boolean;

function containsRule(item: unknown): ArrayRule {
  return (value) => value.some((entry) => isDeepEqual(entry, item));
}

function createArraySchema<Item>(
  itemSchema: BaseSchema<unknown> | undefined,
  rules: readonly ArrayRule[] = [],
): ArraySchema<Item> {
  const createSchemaWithRule = (rule: ArrayRule) =>
    createArraySchema<Item>(itemSchema, appendRule(rules, rule));

  const schema: ArraySchema<Item> = {
    _kind: SchemaKind.ARRAY,
    isValid: (input: unknown): input is Item[] =>
      Array.isArray(input) &&
      (itemSchema === undefined ||
        input.every((item) => itemSchema.isValid(item))) &&
      passesAllRules(input, rules),
    contains: (item) => createSchemaWithRule(containsRule(item)),
    min: (length) => createSchemaWithRule(minLengthRule(length)),
    max: (length) => createSchemaWithRule(maxLengthRule(length)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}

export function array(): ArraySchema<unknown>;
export function array<ItemSchema extends NonOptionalSchema>(
  itemSchema: ItemSchema,
): ArraySchema<InferSchema<ItemSchema>>;
export function array<ItemSchema extends NonOptionalSchema>(
  itemSchema?: ItemSchema,
) {
  const hasInvalidItemSchema = !isValidSchema(itemSchema, { optional: false });

  if (itemSchema !== undefined && hasInvalidItemSchema) {
    throw new TypeError();
  }

  return createArraySchema<InferSchema<ItemSchema>>(itemSchema);
}
