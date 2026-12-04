import { NumberRule } from "./number-rule.core.js";

export function lessThanOrEqualRule(target: number): NumberRule {
  return (value) => value <= target;
}
