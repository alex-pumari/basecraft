import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export type Primitive = string | number | boolean;

export interface LiteralSchema<Literal extends Primitive> extends BaseSchema<
  Literal,
  SchemaKind.Literal
> {
  optional(): OptionalSchema<Literal, SchemaKind.Literal>;
}
