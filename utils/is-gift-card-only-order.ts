import { Order } from "@medusajs/medusa";

export default function (order: Order) {
  return order.items.every((i) => i.variant.product.is_giftcard);
}
