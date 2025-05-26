"use client";
import { fetchCart } from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import { useEffect } from "react";

export default function SeatSelectorPage({
  params,
}: {
  params: { cartId: string };
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (params.cartId) {
      localStorage.setItem("cartId", params.cartId as string);
      dispatch(fetchCart());
    }
  }, [params.cartId, dispatch]);

  return (
    <div className={"text-2xl flex w-full items-center justify-center"}>
      <div>Seat Selector</div>
    </div>
  );
}
