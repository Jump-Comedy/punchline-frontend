import { Discount } from "@medusajs/medusa";

export function isDiscount(obj: any): obj is Discount {
  const o = obj as Discount;
  return (
    o !== undefined && o.id !== undefined && o.rule && o.code !== undefined
  );
}
