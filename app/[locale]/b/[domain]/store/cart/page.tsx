"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Cart: Jump Comedy");
  const router = useRouter();
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const cartId = searchParams.get("cartId");

  useEffect(() => {
    if (cartId) {
      localStorage.setItem("cartId", cartId as string);
      router.push(
        `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/cart?cart_id=${cartId}`,
      );
    }
    const localStorageCartId = localStorage.getItem("cartId");
    if (localStorageCartId) {
      router.push(
        `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/cart?cart_id=${localStorageCartId}`,
      );
    }
  }, [cartId]);

  return <div></div>;
}
