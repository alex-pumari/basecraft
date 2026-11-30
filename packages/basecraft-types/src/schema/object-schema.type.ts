import type { BaseSchema, SchemaKind } from "./base-schema.type.js";
import type { OptionalSchema } from "./optional-schema.type.js";
import type { Shape } from "./shape.type.js";

export type ObjectSchema<Object extends object> = BaseSchema<
  Object,
  SchemaKind.Object
> & {
  readonly shape: Shape<Object>;
  strict(): ObjectSchema<Object>;
  nonEmpty(): ObjectSchema<Object>;
  optional(): OptionalSchema<Object, SchemaKind.Object>;
};
