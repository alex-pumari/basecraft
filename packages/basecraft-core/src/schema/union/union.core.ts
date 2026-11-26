import {
  BaseSchema,
  Brand,
  InferSchema,
  UnionSchema,
} from "@basecraft/types";
import { createOptionalSchema } from "../create-optional-schema.core.js";

type UnionSchemas = readonly [
  BaseSchema<unknown>,
  BaseSchema<unknown>,
  ...BaseSchema<unknown>[],
];

type UnionItem<Schemas extends UnionSchemas> = InferSchema<Schemas[number]>;

export function union<Schemas extends UnionSchemas>(
  schemas: Schemas,
): UnionSchema<UnionItem<Schemas>> {
  const schema: UnionSchema<UnionItem<Schemas>> = {
    _brand: "UNION" as unknown as Brand<UnionItem<Schemas>>,
    isValid: (input: unknown): input is UnionItem<Schemas> =>
      schemas.some((schema) => schema.isValid(input)),
    optional: () => createOptionalSchema(schema),
  };

  return schema;
}
