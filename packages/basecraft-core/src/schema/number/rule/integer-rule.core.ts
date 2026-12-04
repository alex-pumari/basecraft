import { NumberRule } from "./number-rule.core.js";

export function integerRule(): NumberRule {
  return (value) => Number.isInteger(value);
}
