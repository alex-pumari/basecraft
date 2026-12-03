import { BaseSchema, Shape } from "@basecraft/types";
import { object } from "../schema/object/object.core.js";

export function createValidator<Request extends object>(//TODO: refactor
  shape: Shape<Request>,
): BaseSchema<unknown> {
  return object(shape).strict();
}
