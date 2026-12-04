import { IsLiteral } from "./is-literal.type.js";

export type AreAllLiterals<Type> = Type extends unknown
  ? IsLiteral<Type>
  : never;
