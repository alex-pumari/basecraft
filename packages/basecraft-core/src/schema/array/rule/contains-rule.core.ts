import { isDeepEqual } from "../../../util/is-deep-equal.core.js";
import { ArrayRule } from "./array-rule.core.js";

export function containsRule(expectedItem: unknown): ArrayRule {
  return (value) => value.some((item) => isDeepEqual(item, expectedItem));
}
