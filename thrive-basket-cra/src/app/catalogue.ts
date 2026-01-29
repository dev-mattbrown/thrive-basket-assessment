import { dollarsToCents } from "../core/money";
import type { Catalogue } from "../core/types";

export const catalogue: Catalogue = {
  R01: { code: "R01", name: "Red Widget", price: dollarsToCents(32.95) },
  G01: { code: "G01", name: "Green Widget", price: dollarsToCents(24.95) },
  B01: { code: "B01", name: "Blue Widget", price: dollarsToCents(7.95) },
};
