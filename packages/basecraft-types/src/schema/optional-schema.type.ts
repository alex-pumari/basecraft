import { BaseSchema, SchemaKind } from "./base-schema.type.js";

export interface OptionalSchema<
  Type,
  Kind extends SchemaKind = SchemaKind,
> extends BaseSchema<Type | undefined, Kind> {
  readonly _optional: true;
}
