"use client";
import { useEffect, useState, use } from "react";
import { useSearchParams } from "next/navigation";
import { LineItem, ReturnItem } from "@medusajs/medusa";
import RefundItemForm from "@components/refund-item-form";
import { useGetOrderDetailQuery } from "@store/apiSlice";

export default function Page(props: any) {
  const params = use(props.params);
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") as string;
  const { data: order } = useGetOrderDetailQuery(orderId);

  const [lineItem, setLineItem] = useState<LineItem>();
  const [returnItem, setReturnItem] = useState<ReturnItem>();

  useEffect(() => {
    if (!order) return;
    const returnObject = order.returns.find((r) => r.id === params.returnId);
    if (returnObject) {
      setReturnItem(returnObject.items[0]);
      const lineItem = order.items.find(
        (i) => i.id === returnObject.items[0].item_id,
      );
      setLineItem(lineItem);
    }
  }, [order, params.returnId]);

  if (!order || !lineItem || !returnItem) return <div>Loading...</div>;
  return (
    <>
      <RefundItemForm returnItem={returnItem} item={lineItem} order={order} />
    </>
  );
}
