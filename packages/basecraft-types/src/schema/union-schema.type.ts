import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface UnionSchema<UnionType> extends BaseSchema<
  UnionType,
  SchemaKind.Union
> {
  optional(): OptionalSchema<UnionType, SchemaKind.Union>;
}
