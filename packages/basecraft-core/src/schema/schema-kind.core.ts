export const SchemaKind = {
  STRING: "STRING",
  NUMBER: "NUMBER",
  BOOLEAN: "BOOLEAN",
  OBJECT: "OBJECT",
  ARRAY: "ARRAY",
  UNION: "UNION",
} as const;

export type SchemaKind = (typeof SchemaKind)[keyof typeof SchemaKind];
