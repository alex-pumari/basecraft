import { BaseSchema, SchemaKind, OptionalSchema } from "@basecraft/types";

export function createOptionalSchema<Type, Kind extends SchemaKind>(
  schema: BaseSchema<Type, Kind>,
): OptionalSchema<Type, Kind> {
  return {
    _kind: schema._kind,
    _optional: true,
    isValid: (input: unknown): input is Type | undefined =>
      input === undefined || schema.isValid(input),
  };
}
