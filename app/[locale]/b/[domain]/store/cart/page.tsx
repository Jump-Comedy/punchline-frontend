"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { fetchCart, selectCartState } from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import { Cart } from "@medusajs/medusa";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Cart: Jump Comedy");
  const router = useRouter();
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const cartId = searchParams.get("cartId");
  const cart = useSelector(selectCartState) as Cart;
  useState(false);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (cartId) {
      localStorage.setItem("cartId", cartId as string);
      dispatch(fetchCart());
      router.push(
        `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/cart?cart_id=${cartId}`,
      );
    }
  }, [cartId, dispatch]);

  useEffect(() => {
    if (cart) {
      router.push(
        `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/cart?cart_id=${cart.id}`,
      );
    }
  }, [cart]);

  return <div></div>;
}
