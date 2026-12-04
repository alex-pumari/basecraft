import { normalizePlaces } from "../../../util/normalize-places.core.js";
import { countDecimalPlaces } from "../../../util/count-decimal-places.core.js";
import { NumberRule } from "./number-rule.core.js";

export function decimalPlacesRule(places: number): NumberRule {
  const maxPlaces = normalizePlaces(places);
  return (value) => countDecimalPlaces(value) <= maxPlaces;
}
