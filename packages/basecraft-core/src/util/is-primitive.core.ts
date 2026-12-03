import { Primitive } from "@basecraft/types";

export function isPrimitive(
  input: unknown,
): input is Primitive {
  return (
    typeof input === "string" ||
    typeof input === "number" ||
    typeof input === "boolean"
  );
}
