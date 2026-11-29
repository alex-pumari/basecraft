import { BooleanSchema } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { appendRule } from "../../util/append-rule.core.js";
import { passesAllRules } from "../../util/passes-all-rules.core.js";
import { equalToRule } from "../../util/equal-to-rule.core.js";
import { SchemaKind } from "../schema-kind.core.js";

type BooleanRule = (value: boolean) => boolean;

function createBooleanSchema(
  rules: readonly BooleanRule[] = [],
): BooleanSchema {
  const createSchemaWithRule = (rule: BooleanRule) =>
    createBooleanSchema(appendRule(rules, rule));

  const schema: BooleanSchema = {
    _kind: SchemaKind.BOOLEAN,
    isValid: (input: unknown): input is boolean =>
      typeof input === "boolean" && passesAllRules(input, rules),
    equal: (target) => createSchemaWithRule(equalToRule(target)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}

export function boolean(): BooleanSchema {
  return createBooleanSchema();
}
