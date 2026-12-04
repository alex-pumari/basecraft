import { BaseSchema } from "@basecraft/types";
import { isObject } from "../util/is-object.core.js";
import { SchemaKind } from "../schema/schema-kind.core.js";

export type IsSchemaOptions = {
  optional?: boolean;
};

export function isSchema(
  input: unknown,
  options: IsSchemaOptions = {},
): input is BaseSchema<unknown> {
  if (!isObject(input)) {
    return false;
  }

  const hasValidValidator = typeof input.isValid === "function";

  if (!hasValidValidator) {
    return false;
  }

  const isOptionalSchema = input._optional === true;
  const doesOptionalConstraintMatch =
    options.optional === undefined || options.optional === isOptionalSchema;

  if (!doesOptionalConstraintMatch) {
    return false;
  }

  const isObjectSchema = input._kind === SchemaKind.OBJECT;

  if (isObjectSchema) {
    if (!isObject(input.shape)) {
      return false;
    }

    const nestedSchemas = Object.values(input.shape);

    const hasOnlyValidNestedSchemas = nestedSchemas.every((nestedSchema) =>
      isSchema(nestedSchema),
    );

    if (!hasOnlyValidNestedSchemas) {
      return false;
    }
  }

  return true;
}
