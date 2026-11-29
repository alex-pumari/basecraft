import { OptionalSchemaKeys } from "./optional-schema-keys.type.js";
import { Schema } from "./schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export type Shape<ObjectType extends object> = {
  [Key in Exclude<keyof ObjectType, OptionalSchemaKeys<ObjectType>>]-?: Schema<
    ObjectType[Key]
  >;
} & {
  [Key in OptionalSchemaKeys<ObjectType>]-?: OptionalSchema<
    Exclude<ObjectType[Key], undefined>
  >;
};
