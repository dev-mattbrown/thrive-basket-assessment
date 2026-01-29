import type { Cents } from "./money";

export type ProductCode = string;

export type Product = {
  code: ProductCode;
  name: string;
  price: Cents; // stored in cents
};

export type Catalogue = Record<ProductCode, Product>;


export type Offer = {
  name: string;
  discount(items: ProductCode[], catalogue: Catalogue): Cents;
};


export type DeliveryRule = {
  name: string;
  charge(subtotalAfterDiscount: Cents): Cents;
};

export type Totals = {
  subtotal: Cents;
  discount: Cents;
  delivery: Cents;
  total: Cents;
};
