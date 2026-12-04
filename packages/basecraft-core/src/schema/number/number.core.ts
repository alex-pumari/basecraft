import { NumberSchema } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { appendRule } from "../../util/append-rule.core.js";
import { passesAllRules } from "../../util/passes-all-rules.core.js";
import { isFiniteNumber } from "../../util/is-finite-number.core.js";
import { equalToRule } from "../../util/equal-to-rule.core.js";
import { SchemaKind } from "../schema-kind.core.js";
import { integerRule } from "./rule/integer-rule.core.js";
import { positiveRule } from "./rule/positive-rule.core.js";
import { negativeRule } from "./rule/negative-rule.core.js";
import { decimalPlacesRule } from "./rule/decimal-places-rule.core.js";
import { greaterThanRule } from "./rule/greater-than-rule.core.js";
import { lessThanRule } from "./rule/less-than-rule.core.js";
import { lessThanOrEqualRule } from "./rule/less-than-or-equal-rule.core.js";
import { greaterThanOrEqualRule } from "./rule/greater-than-or-equal-rule.core.js";
import type { NumberRule } from "./rule/number-rule.core.js";

function createNumberSchema(rules: readonly NumberRule[] = []): NumberSchema {
  const createSchemaWithRule = (rule: NumberRule) =>
    createNumberSchema(appendRule(rules, rule));

  const schema: NumberSchema = {
    _kind: SchemaKind.NUMBER,
    isValid: (input: unknown): input is number =>
      isFiniteNumber(input) && passesAllRules(input, rules),
    int: () => createSchemaWithRule(integerRule()),
    positive: () => createSchemaWithRule(positiveRule()),
    negative: () => createSchemaWithRule(negativeRule()),
    decimal: (places) => createSchemaWithRule(decimalPlacesRule(places)),
    equal: (target) => createSchemaWithRule(equalToRule(target)),
    gt: (target) => createSchemaWithRule(greaterThanRule(target)),
    gte: (target) => createSchemaWithRule(greaterThanOrEqualRule(target)),
    lt: (target) => createSchemaWithRule(lessThanRule(target)),
    lte: (target) => createSchemaWithRule(lessThanOrEqualRule(target)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}

export function number(): NumberSchema {
  return createNumberSchema();
}
