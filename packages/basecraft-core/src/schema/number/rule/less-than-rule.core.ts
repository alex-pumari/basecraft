import { NumberRule } from "./number-rule.core.js";

export function lessThanRule(target: number): NumberRule {
  return (value) => value < target;
}
