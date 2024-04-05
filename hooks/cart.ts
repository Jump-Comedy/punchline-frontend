import { useSelector } from "react-redux";
import { selectCartState } from "../store/cart-slice";

export function useCart() {
  return useSelector(selectCartState);
}
