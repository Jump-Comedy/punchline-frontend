"use client";
import { useEffect, useState } from "react";
import { useMedusa } from "../../../../../../hooks/medusa";
import { useSearchParams } from "next/navigation";
import { LineItem, Order, ReturnItem } from "@medusajs/medusa";
import RefundItemForm from "../../../../../../components/refund-item-form";

export default function Page({ params }: any) {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") as string;
  const { medusa } = useMedusa();
  const [order, setOrder] = useState<Order>();
  const [lineItem, setLineItem] = useState<LineItem>();
  const [returnItem, setReturnItem] = useState<ReturnItem>();

  useEffect(() => {
    medusa.admin.orders.retrieve(orderId).then((result) => {
      setOrder(result.order);
      const returnObject = result.order.returns.find(
        (r) => r.id === params.returnId,
      );
      if (returnObject) {
        setReturnItem(returnObject.items[0]);
        const lineItem = result.order.items.find(
          (i) => i.id === returnObject.items[0].item_id,
        );
        setLineItem(lineItem);
      }
    });
  }, [orderId, medusa, params.returnId]);

  if (!order || !lineItem || !returnItem) return <div>Loading...</div>;
  return (
    <>
      <RefundItemForm returnItem={returnItem} item={lineItem} order={order} />
    </>
  );
}
