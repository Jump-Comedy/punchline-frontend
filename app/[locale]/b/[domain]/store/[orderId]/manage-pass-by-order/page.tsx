"use client";
import { useGetOrderDetailQuery } from "@store/apiSlice";
import OrderPassEligibleEvents from "@components/order-pass-eligible-events";
import { PageNameNew } from "@components/page-name-new";
import React, { use } from "react";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: order } = useGetOrderDetailQuery(params.orderId);

  if (!order) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={"Manage Your Pass"} />

      <OrderPassEligibleEvents order={order} />
    </div>
  );
}
