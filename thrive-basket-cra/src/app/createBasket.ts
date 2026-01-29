import { Basket } from "../core/Basket";
import { catalogue } from "./catalogue";
import { thresholdDelivery } from "../core/delivery/thresholdDelivery";
import { redWidgetBogoHalf } from "../core/offers/redWidgetBogoHalf";

// FOR cREating a new Basket with given catalogue, delivery rule, and offers
export const createBasket = () => new Basket(catalogue, thresholdDelivery, [redWidgetBogoHalf("R01")]);
