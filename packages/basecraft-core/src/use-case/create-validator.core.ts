import { ObjectSchema, Shape } from "@basecraft/types";
import { object } from "../schema/object/object.core.js";

export function createValidator<Object extends object>(
  shape: Shape<Object>,
): ObjectSchema<Object> {
  return object<Object>(shape).strict();
}
