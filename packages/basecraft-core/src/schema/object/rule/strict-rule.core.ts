import { ObjectRule } from "./object-rule.core.js";

export function strictRule(keys: readonly string[]): ObjectRule {
  return (value) => Object.keys(value).every((key) => keys.includes(key));
}
