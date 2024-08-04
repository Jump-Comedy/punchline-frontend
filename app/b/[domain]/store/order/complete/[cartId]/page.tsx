"use client";
import React, { useEffect } from "react";
import OrderConfirmation from "@components/order-confirmation";
import { useAppDispatch } from "@store/store";
import { newCart } from "@store/cart-slice";

export default function Page({ params }: any) {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(newCart());
  }, []);

  return <OrderConfirmation cartId={params.cartId} />;
}
