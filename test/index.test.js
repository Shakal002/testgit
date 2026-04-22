import { division } from "../Division.js";

test('division of numbers', () => {
  expect(division(6, 3)).toBe(2);
  expect(division(0, 5)).toBe(1);
  expect(division(5, 0)).toBe(1);
});
