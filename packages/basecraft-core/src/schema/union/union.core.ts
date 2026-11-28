import { InferSchema, NonOptionalSchema, UnionSchema } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { SchemaKind } from "../schema-kind.core.js";

export type UnionMemberSchema = NonOptionalSchema;

export type UnionSchemas = readonly [
  UnionMemberSchema,
  UnionMemberSchema,
  ...UnionMemberSchema[],
];

type InferUnionSchema<Schemas extends UnionSchemas> = InferSchema<
  Schemas[number]
>;

export function union<Schemas extends UnionSchemas>(
  schemas: Schemas,
): UnionSchema<InferUnionSchema<Schemas>> {
  const hasValidUnionInput = Array.isArray(schemas) && schemas.length > 0;

  if (!hasValidUnionInput) {
    throw new TypeError();
  }

  schemas.forEach((schema) => {
    const hasValidValidationMethod =
      typeof schema === "object" &&
      schema !== null &&
      typeof schema.isValid === "function";

    if (!hasValidValidationMethod) {
      throw new TypeError();
    }

    const isOptionalSchema = schema._optional === true;

    if (isOptionalSchema) {
      throw new TypeError();
    }
  });

  const schema: UnionSchema<InferUnionSchema<Schemas>> = {
    _kind: SchemaKind.UNION,
    isValid: (input: unknown): input is InferUnionSchema<Schemas> =>
      schemas.some((schema) => schema.isValid(input)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}
