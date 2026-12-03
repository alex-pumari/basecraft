import { BaseSchema, Shape } from "@basecraft/types";
import { object } from "../schema/object/object.core.js";

export function createRequestValidator<Request extends object>(
  shape: Shape<Request>,
): BaseSchema<unknown> {
  return object(shape).strict();
}
