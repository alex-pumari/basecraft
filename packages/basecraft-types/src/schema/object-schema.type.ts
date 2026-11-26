import type { BaseSchema } from "./base-schema.type.js";
import type { OptionalSchema } from "./optional-schema.type.js";
import type { Shape } from "./shape.type.js";

export type ObjectSchema<ObjectType extends object> = BaseSchema<
  ObjectType,
  "OBJECT"
> &
  Shape<ObjectType> & {
    strict(): ObjectSchema<ObjectType>;
    nonEmpty(): ObjectSchema<ObjectType>;
    optional(): OptionalSchema<ObjectType>;
  };
