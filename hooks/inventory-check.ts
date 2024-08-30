import { useLazyCheckInventoryQuery } from "@store/apiSlice";

export default function useInventoryCheck() {
  const [checkInventory] = useLazyCheckInventoryQuery();

  const inventoryCheck = async (cart_id: string) => {
    await checkInventory(cart_id).unwrap();
  };

  return { checkInventory: inventoryCheck };
}
