import { InferSchema, NonOptionalSchema, UnionSchema } from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";
import { isValidSchema } from "../is-valid-schema.core.js";
import { SchemaKind } from "../schema-kind.core.js";

type UnionSchemas = readonly [
  NonOptionalSchema,
  NonOptionalSchema,
  ...NonOptionalSchema[],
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
    if (!isValidSchema(schema, { optional: false })) {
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
