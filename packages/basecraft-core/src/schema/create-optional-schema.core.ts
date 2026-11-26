import { BaseSchema, OptionalSchema } from "@basecraft/types";

export function createOptionalSchema<Type>(
  schema: BaseSchema<Type>,
): OptionalSchema<Type> {
  return {
    _kind: "OPTIONAL",
    isValid: (input: unknown): input is Type | undefined =>
      input === undefined || schema.isValid(input),
  };
}
