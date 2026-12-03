import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface StringSchema extends BaseSchema<string, SchemaKind.String> {
  contains(substring: string): StringSchema;
  email(): StringSchema;
  equal(target: string): StringSchema;
  min(length: number): StringSchema;
  max(length: number): StringSchema;
  optional(): OptionalSchema<string, SchemaKind.String>;
}
