import { NumberRule } from "./number-rule.core.js";

export function negativeRule(): NumberRule {
  return (value) => value < 0;
}
