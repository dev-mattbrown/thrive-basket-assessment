import type { Catalogue, DeliveryRule, Offer, ProductCode, Totals } from "./types";


export class Basket {
  private items: ProductCode[] = [];

  constructor(
    private readonly catalogue: Catalogue,
    private readonly deliveryRule: DeliveryRule,
    private readonly offers: Offer[] = []
  ) {}

//Add product by code (e.g., "R01")
  add(code: ProductCode): void {
    if (!this.catalogue[code]) {
      throw new Error(`Unknown product code: ${code}`);
    }
    this.items.push(code);
  }

//Read basket items (useful for UI/tests)
  getItems(): ProductCode[] {
    return [...this.items];
  }

//Clear basket
  clear(): void {
    this.items = [];
  }

//Calculate totals: subtotal, discount, delivery, total
  total(): Totals {
    const subtotal = this.items.reduce((sum, code) => sum + this.catalogue[code].price, 0);

    const discount = this.offers.reduce((sum, offer) => sum + offer.discount(this.items, this.catalogue), 0);

    const subtotalAfterDiscount = Math.max(0, subtotal - discount);
    const delivery = this.deliveryRule.charge(subtotalAfterDiscount);

    return {
      subtotal,
      discount,
      delivery,
      total: subtotalAfterDiscount + delivery,
    };
  }
}
