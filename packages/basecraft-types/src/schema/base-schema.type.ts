export interface BaseSchema<Type, Kind extends string = string> {
  readonly _kind: Kind;
  isValid(input: unknown): input is Type;
}

export namespace Kind {
  export type String = "STRING";
  export type Number = "NUMBER";
  export type Boolean = "BOOLEAN";
  export type Array = "ARRAY";
  export type Object = "OBJECT";
  export type Union = "UNION";
  export type Optional = "OPTIONAL";
}

