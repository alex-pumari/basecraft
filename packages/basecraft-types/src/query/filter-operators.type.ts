import { NonEmpty } from "../util/non-empty.type.js";

export type FilterOperators<Value> = NonEmpty<{
  eq?: Value;
  ne?: Value;
  in?: Value[];

  gt?: Value;
  gte?: Value;
  lt?: Value;
  lte?: Value;
}>;
