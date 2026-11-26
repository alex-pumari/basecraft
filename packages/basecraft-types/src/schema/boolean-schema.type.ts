import { BaseSchema } from "./base-schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export interface BooleanSchema extends BaseSchema<boolean, "BOOLEAN"> {
  equal(target: boolean): BooleanSchema;
  optional(): OptionalSchema<boolean>;
}
