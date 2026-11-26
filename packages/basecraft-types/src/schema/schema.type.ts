import { StringSchema } from "./string-schema.type.js";
import { ArraySchema } from "./array-schema.type.js";
import { BooleanSchema } from "./boolean-schema.type.js";
import { NumberSchema } from "./number-schema.type.js";
import { ObjectSchema } from "./object-schema.type.js";
import { UnionSchema } from "./union-schema.type.js";

type IsUnionSchema<Type, OriginalType = Type> = Type extends unknown
  ? [OriginalType] extends [Type]
    ? false
    : true
  : never;

export type Schema<Type> = [Type] extends [boolean]
  ? BooleanSchema
  : IsUnionSchema<Type> extends true
    ? UnionSchema<Type>
    : Type extends number
      ? NumberSchema
      : Type extends string
        ? StringSchema
        : Type extends readonly (infer Item)[]
          ? ArraySchema<Item>
          : Type extends object
            ? ObjectSchema<Type>
            : never;
