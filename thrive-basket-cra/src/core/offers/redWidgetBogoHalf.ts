import type { Catalogue, Offer, ProductCode } from "../types";


//imPlementing  "Buy one red widget, get the second half price"
 //For every pair of R01: one item gets 50% off
 
export const redWidgetBogoHalf = (redCode: ProductCode = "R01"): Offer => ({
  name: "R01 BOGO half-off",
  discount(items, catalogue) {
    const red = catalogue[redCode];
    if (!red) return 0;

    const redCount = items.filter((c) => c === redCode).length;
    const discountedItems = Math.floor(redCount / 2);

    // Half price rounded to nearest cent:
    // e.g., 3295 / 2 = 1647.5 -> 1648
    const halfPrice = Math.round(red.price / 2);

    return discountedItems * halfPrice;
  },
});
