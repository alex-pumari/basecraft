import { OptionalSchemaKeys } from "./optional-schema-keys.type.js";
import { Simplify } from "../util/simplify.type.js";
import { Schema } from "./schema.type.js";
import { OptionalSchema } from "./optional-schema.type.js";

export type Shape<Object extends object> = Simplify<
  {
    [Key in Exclude<keyof Object, OptionalSchemaKeys<Object>>]-?: Schema<
      Object[Key]
    >;
  } & {
    [Key in OptionalSchemaKeys<Object>]-?: OptionalSchema<
      Exclude<Object[Key], undefined>
    >;
  }
>;
