"use client";
import { useGetOrderDetailQuery } from "@store/apiSlice";
import OrderPassEligibleEvents from "@components/order-pass-eligible-events";

export default function Page({ params }: any) {
  const { data: order } = useGetOrderDetailQuery(params.orderId);

  if (!order) return <div>Loading...</div>;
  return (
    <div>
      <OrderPassEligibleEvents order={order} />
    </div>
  );
}
