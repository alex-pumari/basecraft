import { NumberRule } from "./number-rule.core.js";

export function greaterThanOrEqualRule(target: number): NumberRule {
  return (value) => value >= target;
}
