import { NumberRule } from "./number-rule.core.js";

export function positiveRule(): NumberRule {
  return (value) => value > 0;
}
