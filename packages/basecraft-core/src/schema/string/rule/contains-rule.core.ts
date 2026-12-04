import { StringRule } from "./string-rule.core.js";

export function containsRule(substring: string): StringRule {
  return (value) => value.includes(substring);
}
