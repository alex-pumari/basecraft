import { BaseSchema, SchemaKind } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface ArraySchema<ItemType> extends BaseSchema<
  ItemType[],
  SchemaKind.Array
> {
  contains(item: ItemType): ArraySchema<ItemType>;
  min(length: number): ArraySchema<ItemType>;
  max(length: number): ArraySchema<ItemType>;
  optional(): OptionalSchema<ItemType[], SchemaKind.Array>;
}
