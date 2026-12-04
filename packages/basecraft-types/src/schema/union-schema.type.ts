import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface UnionSchema<Union> extends BaseSchema<
  Union,
  SchemaKind.Union
> {
  readonly _type?: (value: Union) => Union;
  optional(): OptionalSchema<Union, SchemaKind.Union>;
}
