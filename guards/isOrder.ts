import { Order } from "@medusajs/medusa";

export function isOrder(obj: any): obj is Order {
  const o = obj as Order;
  return o !== undefined && o.id !== undefined && o.display_id !== undefined;
}
