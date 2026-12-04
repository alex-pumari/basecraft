import { NumberRule } from "./number-rule.core.js";

export function greaterThanRule(target: number): NumberRule {
  return (value) => value > target;
}
