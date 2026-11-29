import { BaseSchema } from "@basecraft/types";

export type IsValidSchemaOptions = {
  optional?: boolean;
};

export function isValidSchema(
  schema: unknown,
  options: IsValidSchemaOptions = {},
): schema is BaseSchema<unknown> {
  const hasValidValidationMethod =
    typeof schema === "object" &&
    schema !== null &&
    "isValid" in schema &&
    typeof schema.isValid === "function";

  if (!hasValidValidationMethod) {
    return false;
  }

  const isOptionalSchema = "_optional" in schema && schema._optional === true;

  return (
    options.optional === undefined || options.optional === isOptionalSchema
  );
}
