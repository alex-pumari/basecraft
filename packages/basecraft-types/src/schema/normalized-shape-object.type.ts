import { Simplify } from "../util/simplify.type.js";
import { OptionalSchemaKeys } from "./optional-schema-keys.type.js";

type NormalizedShapeType<Type> = Type extends readonly unknown[]
  ? Type
  : Type extends object
    ? NormalizedShapeObject<Type>
    : Type;

// Normalizes `key: T | undefined` into `key?: T`, recursively.
export type NormalizedShapeObject<Object> = Simplify<
  {
    [
      Key in Exclude<keyof Object, OptionalSchemaKeys<Object>>
    ]-?: NormalizedShapeType<Object[Key]>;
  } & {
    [Key in OptionalSchemaKeys<Object>]?: NormalizedShapeType<
      Exclude<Object[Key], undefined>
    >;
  }
>;
