import { BaseSchema } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface UnionSchema<ItemType> extends BaseSchema<ItemType, "UNION"> {
  optional(): OptionalSchema<ItemType>;
}
