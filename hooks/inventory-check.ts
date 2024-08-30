import { useLazyCheckInventoryQuery } from "@store/apiSlice";
import { useMedusa } from "@hooks/medusa";
import { useCart } from "@hooks/cart";

export default function useInventoryCheck() {
  const [checkInventory] = useLazyCheckInventoryQuery();
  const { medusa } = useMedusa();
  const cart = useCart();

  const inventoryCheck = async (cart_id: string) => {
    if (!cart) throw new Error("No cart found");
    const response = await medusa.carts.retrieve(cart_id);
    if (response.cart.total !== cart.total) {
      throw new Error(
        "There's an inconsistency with the cart, please close the window and try again.",
      );
    }
    await checkInventory(cart_id).unwrap();
  };

  return { checkInventory: inventoryCheck };
}
