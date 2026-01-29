import { createBasket } from "../app/createBasket";
import { centsToDollars } from "./money";

const asDollars = (cents: number) => Number(centsToDollars(cents).toFixed(2));

// Test cases from the assessment:
test("B01, G01 => $37.85", () => {
  const b = createBasket();
  b.add("B01");
  b.add("G01");
  expect(asDollars(b.total().total)).toBe(37.85);
});

test("R01, R01 => $54.37", () => {
  const b = createBasket();
  b.add("R01");
  b.add("R01");
  expect(asDollars(b.total().total)).toBe(54.37);
});

test("R01, G01 => $60.85", () => {
  const b = createBasket();
  b.add("R01");
  b.add("G01");
  expect(asDollars(b.total().total)).toBe(60.85);
});

test("B01, B01, R01, R01, R01 => $98.27", () => {
  const b = createBasket();
  b.add("B01");
  b.add("B01");
  b.add("R01");
  b.add("R01");
  b.add("R01");
  expect(asDollars(b.total().total)).toBe(98.27);
});
