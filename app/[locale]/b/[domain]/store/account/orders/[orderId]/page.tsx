"use client";
import { useEffect, useState, use } from "react";
import { Order } from "@medusajs/medusa";
import { ViewOrder } from "@components/view-order";
import { useLazyGetOrderDetailQuery } from "@store/apiSlice";

export default function Page(props: any) {
  const params = use(props.params);
  const [getOrder] = useLazyGetOrderDetailQuery();
  const [order, setOrder] = useState<Order | undefined>();

  useEffect(() => {
    if (params.orderId) {
      const load = async () => {
        const result = await getOrder(params.orderId);
        setOrder(result.data);
      };
      load();
    }
  }, [params.orderId, getOrder]);
  if (order === undefined) return <></>;
  return (
    <>
      <ViewOrder order={order} />
    </>
  );
}
