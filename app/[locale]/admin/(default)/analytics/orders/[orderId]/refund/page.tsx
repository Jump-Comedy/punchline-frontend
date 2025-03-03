"use client";
import React, { useEffect, useState } from "react";
import { Order } from "@medusajs/medusa";
import { PageNameNew } from "@components/page-name-new";
import { useMedusa } from "@hooks/medusa";
import RefundItemForm from "@components/refund-item-form";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const [order, setOrder] = useState<Order | undefined>();
  const { medusa } = useMedusa();

  useEffect(() => {
    console.log("in order call use effect");
    setTimeout(() => {
      medusa.admin.orders
        .retrieve(params.orderId)
        // @ts-ignore
        .then((result) => setOrder(result.data))
        .catch((e) => console.log("problem getting order", e));
    }, 300);
  }, [params.orderId, medusa]);
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!order || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/orders")}
          text={"Manage Orders"}
        />
        <BreadcrumbsLink
          href={`/admin/analytics/orders/${order.id}`}
          text={`Order ${order.display_id} Details`}
        />
        <BreadcrumbsLastItem text={"Refund"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Issue Refund for Order #${order.display_id}`} />
      <div className={"flex flex-col gap-y-2"}>
        {order.items.map((item) => (
          <RefundItemForm key={item.id} item={item} order={order} />
        ))}
      </div>
    </>
  );
}
