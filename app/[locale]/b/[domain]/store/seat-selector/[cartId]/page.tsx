"use client";
import { fetchCart } from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import { useEffect, use } from "react";

export default function SeatSelectorPage(
  props: {
    params: Promise<{ cartId: string }>;
  }
) {
  const params = use(props.params);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (params.cartId) {
      localStorage.setItem("cartId", params.cartId as string);
      dispatch(fetchCart());
    }
  }, [params.cartId, dispatch]);

  return (
    <div
      className={
        "text-2xl flex flex-col gap-4 w-full items-center justify-center"
      }
    >
      <div className={"mb-4"}>Seat Selector</div>
      <div className={"flex gap-x-2 place-content-center items-center bg-gray-500 rounded-lg p-4"}>
        <div>
          <span className="text-white loading loading-bars loading-lg"></span>
          <span className="text-white loading loading-bars loading-lg"></span>
          <span className="text-white loading loading-bars loading-lg"></span>
          <span className="text-white loading loading-bars loading-lg"></span>
        </div>
      </div>{" "}
    </div>
  );
}
