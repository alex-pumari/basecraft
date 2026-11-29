import { StringSchema } from "./string-schema.type.js";
import { ArraySchema } from "./array-schema.type.js";
import { BooleanSchema } from "./boolean-schema.type.js";
import { NumberSchema } from "./number-schema.type.js";
import { ObjectSchema } from "./object-schema.type.js";
import { UnionSchema } from "./union-schema.type.js";
import { NormalizedShapeObject } from "./normalized-shape-object.type.js";

type IsUnionSchema<
  CandidateType,
  WholeType = CandidateType,
> = CandidateType extends unknown
  ? [WholeType] extends [CandidateType]
    ? false
    : true
  : never;

export type Schema<Type> = undefined extends Type
  ? never
  : [Type] extends [boolean]
    ? BooleanSchema
    : IsUnionSchema<Type> extends true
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
