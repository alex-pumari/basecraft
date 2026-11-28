import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface NumberSchema extends BaseSchema<number, SchemaKind.Number> {
  int(): NumberSchema;
  positive(): NumberSchema;
  negative(): NumberSchema;
  decimal(places: number): NumberSchema;
  equal(target: number): NumberSchema;
  in(values: readonly [number, ...number[]]): NumberSchema;
  gt(target: number): NumberSchema;
  gte(target: number): NumberSchema;
  lt(target: number): NumberSchema;
  lte(target: number): NumberSchema;
  optional(): OptionalSchema<number, SchemaKind.Number>;
}
