"use client";
import React, { use } from "react";
import { PageNameNew } from "@components/page-name-new";
import RefundItemForm from "@components/refund-item-form";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import useLiveViewUrl from "@hooks/create-liveview-url";
import { useGetOrderDetailQuery } from "@store/apiSlice";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: order } = useGetOrderDetailQuery(params.orderId);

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
          href={createLiveViewUrl(`/live/admin/orders/${order.id}`)}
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
