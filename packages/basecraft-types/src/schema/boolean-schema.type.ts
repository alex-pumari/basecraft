import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface BooleanSchema extends BaseSchema<boolean, SchemaKind.Boolean> {
  equal(target: boolean): BooleanSchema;
  optional(): OptionalSchema<boolean, SchemaKind.Boolean>;
}
