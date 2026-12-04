import { Primitive } from "../schema/literal-schema.type.js";
import { AreAllLiterals } from "./are-all-literals.type.js";

export type IsLiteralUnion<Type> = [Type] extends [Primitive]
  ? false extends AreAllLiterals<Type>
    ? false
    : true
  : false;
