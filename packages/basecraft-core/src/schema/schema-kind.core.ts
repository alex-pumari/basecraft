import type { SchemaKind as SchemaKindName } from "@basecraft/types";

export const SchemaKind = {
  STRING: "STRING",
  NUMBER: "NUMBER",
  BOOLEAN: "BOOLEAN",
  OBJECT: "OBJECT",
  ARRAY: "ARRAY",
  UNION: "UNION",
  LITERAL: "LITERAL",
} as const satisfies Record<SchemaKindName, SchemaKindName>;

export type SchemaKind = (typeof SchemaKind)[keyof typeof SchemaKind];
