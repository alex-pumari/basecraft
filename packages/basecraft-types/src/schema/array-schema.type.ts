import { BaseSchema, Kind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface ArraySchema<Item> extends BaseSchema<Item[], Kind.Array> {
  contains(item: Item): ArraySchema<Item>;
  min(length: number): ArraySchema<Item>;
  max(length: number): ArraySchema<Item>;
  optional(): OptionalSchema<Item[]>;
}
