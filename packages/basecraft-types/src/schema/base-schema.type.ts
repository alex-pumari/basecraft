export type SchemaKind =
  | "STRING"
  | "NUMBER"
  | "BOOLEAN"
  | "ARRAY"
  | "OBJECT"
  | "UNION"
  | "LITERAL";

export interface BaseSchema<Type, Kind extends SchemaKind = SchemaKind> {
  readonly _kind: Kind;
  isValid(input: unknown): input is Type;
}

export namespace SchemaKind {
  export type String = "STRING";
  export type Number = "NUMBER";
  export type Boolean = "BOOLEAN";
  export type Array = "ARRAY";
  export type Object = "OBJECT";
  export type Union = "UNION";
  export type Literal = "LITERAL";
}
