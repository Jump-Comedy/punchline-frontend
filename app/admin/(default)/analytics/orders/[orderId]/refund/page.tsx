"use client";
import React, { useEffect, useState } from "react";
import { Order } from "@medusajs/medusa";
import Link from "next/link";
import { PageNameNew } from "../../../../../../../components/page-name-new";
import { useMedusa } from "../../../../../../../hooks/medusa";
import RefundItemForm from "../../../../../../../components/refund-item-form";

export default function Page({ params }: any) {
  const [order, setOrder] = useState<Order | undefined>();
  const { medusa } = useMedusa();

  useEffect(() => {
    medusa.admin.orders
      .retrieve(params.orderId)
      .then((result) => setOrder(result.order));
  }, [params.orderId]);

  if (!order) return <div>Loading...</div>;
  return (
    <>
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/analytics/orders"}>Orders</Link>
          </li>
          <li>
            <Link href={`/admin/analytics/orders/${order.id}`}>
              Order #{order.display_id} Details
            </Link>
          </li>
          <li>Refund</li>
        </ul>
      </div>
      <PageNameNew title={`Issue Refund for Order #${order.display_id}`} />
      <div className={"flex flex-col gap-y-2"}>
        {order.items.map((item) => (
          <RefundItemForm key={item.id} item={item} order={order} />
        ))}
      </div>
    </>
  );
}
