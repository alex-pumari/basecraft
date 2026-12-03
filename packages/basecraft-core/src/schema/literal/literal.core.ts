import { LiteralSchema, Primitive } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { isPrimitive } from "../../util/is-primitive.core.js";
import { SchemaKind } from "../schema-kind.core.js";
import { isNumber } from "../../util/is-number.core.js";
import { isFiniteNumber } from "../../util/is-finite-number.core.js";

export function literal<const Value extends Primitive>(
  value: Value,
): LiteralSchema<Value> {
  if (
    !isPrimitive(value) ||
    (isNumber(value) && !isFiniteNumber(value))
  ) {
    throw new TypeError();
  }

  const schema: LiteralSchema<Value> = {
    _kind: SchemaKind.LITERAL,
    isValid: (input: unknown): input is Value =>
      input === value || (isNumber(input) && isNumber(value) && Number.isNaN(input) && Number.isNaN(value)), //TODO
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}
