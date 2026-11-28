import { BaseSchema } from "./base-schema.type.js";

export type NonOptionalSchema = BaseSchema<unknown> & {
  readonly _optional?: undefined;
};
