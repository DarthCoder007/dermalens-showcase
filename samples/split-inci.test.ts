import { expect, test } from "vitest";
import { splitInciText } from "./split-inci";

test.each([
  ["Aqua, Glycerin, Parfum.", ["Aqua", "Glycerin", "Parfum"]],
  ["Aqua,1,2-Hexanediol, Glycerin", ["Aqua", "1,2-Hexanediol", "Glycerin"]],
  ["Aqua (Water, Eau), Glycerin", ["Aqua (Water, Eau)", "Glycerin"]],
  [" , ,", []],
])("%j", (text, expected) => {
  expect(splitInciText(text)).toEqual(expected);
});
