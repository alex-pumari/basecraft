import { FilterOperators } from "./filter-operators.type.js";
import { NonEmpty } from "../util/non-empty.type.js";

export type Filter<Field extends string, Value> = {
  field: Field;
  operators: FilterOperators<Value>;
};

export type FilterGroup<Field extends string, Value> = NonEmpty<{
  AND?: Array<Filter<Field, Value> | FilterGroup<Field, Value>>;
  OR?: Array<Filter<Field, Value> | FilterGroup<Field, Value>>;
}>;
