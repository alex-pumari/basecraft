export type Kind =
  "STRING" | "NUMBER" | "BOOLEAN" | "ARRAY" | "OBJECT" | "UNION" | "OPTIONAL";

export interface BaseSchema<Type, Kind extends string = string> {
  readonly _kind: Kind;
  isValid(input: unknown): input is Type;
}
