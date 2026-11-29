import { Simplify } from "../util/simplify.type.js";
import { InferSchema } from "./infer-schema.type.js";

type OptionalSchemaMarker = {
  readonly _optional: true;
};

type OptionalSchemaKeys<Shape> = {
  [Key in keyof Shape]: Shape[Key] extends OptionalSchemaMarker ? Key : never;
}[keyof Shape];

export type InferShape<Shape> = Simplify<
  {
    [Key in Exclude<keyof Shape, OptionalSchemaKeys<Shape>>]: InferSchema<
      Shape[Key]
    >;
  } & {
    [Key in OptionalSchemaKeys<Shape>]?: InferSchema<Shape[Key]>;
  }
>;
