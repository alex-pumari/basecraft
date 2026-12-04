export type IsLiteral<Type> = [Type] extends [string]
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
