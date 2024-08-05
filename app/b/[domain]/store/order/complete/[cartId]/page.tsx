"use client";
import React, { useEffect } from "react";
import OrderConfirmation from "@components/order-confirmation";
import { useAppDispatch } from "@store/store";
import { newCart, replaceCart } from "@store/cart-slice";

export default function Page({ params }: any) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const cart = dispatch(newCart());
    dispatch(replaceCart(cart));
  }, []);

  return <OrderConfirmation cartId={params.cartId} />;
}
