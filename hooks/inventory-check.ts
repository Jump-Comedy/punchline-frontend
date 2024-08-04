import { Cart } from "@medusajs/medusa";
import { useLazyCheckInventoryQuery } from "@store/apiSlice";

export default function useInventoryCheck() {
  const [checkInventory] = useLazyCheckInventoryQuery();

  const inventoryCheck = async (cart: Cart) => {
    const remainingInventory = cart.items.map(
      (i) => i.variant.inventory_quantity,
    );
    const doInventoryCheck = remainingInventory.some((n) => n < 10);
    if (doInventoryCheck) {
      const result = await checkInventory(cart.id).unwrap();
      if (!result) {
        throw new Error(
          "Not enough inventory for some of the items in your cart.",
        );
      }
    }
  };

  return { checkInventory: inventoryCheck };
}
