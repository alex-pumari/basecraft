import { StringSchema } from "./string-schema.type.js";
import { ArraySchema } from "./array-schema.type.js";
import { BooleanSchema } from "./boolean-schema.type.js";
import { NumberSchema } from "./number-schema.type.js";
import { ObjectSchema } from "./object-schema.type.js";
import { UnionSchema } from "./union-schema.type.js";
import { LiteralSchema, Primitive } from "./literal-schema.type.js";
import { NormalizedShapeObject } from "./normalized-shape-object.type.js";

type IsUnion<//TODO: sacar todos los utils a archivos apartes y agregar tests de tipos en __test__
  CandidateType,
  WholeType = CandidateType,
> = CandidateType extends unknown
  ? [WholeType] extends [CandidateType]
    ? false
    : true
  : never;

type IsLiteral<Type> = [Type] extends [string]
  ? string extends Type
    ? false
    : true
  : [Type] extends [number]
    ? number extends Type
      ? false
      : true
    : [Type] extends [boolean]
      ? boolean extends Type
        ? false
        : true
      : false;

type AreAllLiterals<Type> = Type extends unknown
  ? IsLiteral<Type>
  : never;

type IsLiteralUnion<Type> = [Type] extends [Primitive]
  ? false extends AreAllLiterals<Type>
    ? false
    : true
  : false;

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
