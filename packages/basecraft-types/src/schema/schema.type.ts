import { StringSchema } from "./string-schema.type.js";
import { ArraySchema } from "./array-schema.type.js";
import { BooleanSchema } from "./boolean-schema.type.js";
import { NumberSchema } from "./number-schema.type.js";
import { ObjectSchema } from "./object-schema.type.js";
import { UnionSchema } from "./union-schema.type.js";
import { IsUnion } from "../util/is-union.type.js";
import { IsLiteral } from "../util/is-literal.type.js";
import { IsLiteralUnion } from "../util/is-literal-union.type.js";
import { NormalizedShapeObject } from "./normalized-shape-object.type.js";
import { LiteralSchema, Primitive } from "./literal-schema.type.js";

export type Schema<Type> = undefined extends Type
  ? never
  : IsLiteral<Type> extends true
    ? IsUnion<Type> extends true
      ? UnionSchema<Type & Primitive>
      : LiteralSchema<Type & Primitive>
    : [Type] extends [boolean]
      ? BooleanSchema
      : IsLiteralUnion<Type> extends true
        ? UnionSchema<Type & Primitive>
        : IsUnion<Type> extends true
          ? UnionSchema<Type>
          : Type extends number
            ? NumberSchema
            : Type extends string
              ? StringSchema
              : Type extends readonly (infer Item)[]
                ? undefined extends Item
                  ? never
                  : ArraySchema<Item>
                : Type extends object
                  ? ObjectSchema<NormalizedShapeObject<Type>>
                  : never;
