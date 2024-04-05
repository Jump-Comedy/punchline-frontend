"use client";
import React from "react";
import OrderConfirmation from "../../../../../components/order-confirmation";

export default function Page({ params }: any) {
  return <OrderConfirmation cartId={params.cartId} />;
}
