import { ObjectRule } from "./object-rule.core.js";

export function nonEmptyRule(keys: readonly string[]): ObjectRule {
  return (value) => {
    const allObjectKeys = Object.keys(value);
    const relevantKeys = keys.length > 0 ? keys : allObjectKeys;

    return relevantKeys.some((key) => value[key] !== undefined);
  };
}
