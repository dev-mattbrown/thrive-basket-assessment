import type { DeliveryRule } from "../types";
import { dollarsToCents } from "../money";


//initialli i am just using the values i see in assessment
// Under $50 => $4.95
// Under $90 => $2.95
// -----> $90+ => $0
export const thresholdDelivery: DeliveryRule = {
  name: "Threshold delivery",
  charge(subtotalAfterDiscount) {
    if (subtotalAfterDiscount < dollarsToCents(50)) return dollarsToCents(4.95);
    if (subtotalAfterDiscount < dollarsToCents(90)) return dollarsToCents(2.95);
    return 0;
  },
};
