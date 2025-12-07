"use client";
import { useGetOrderDetailQuery } from "@store/apiSlice";
import { PageNameNew } from "@components/page-name-new";
import ChangeSeats from "@components/change-seats";
import { useDocumentTitle } from "usehooks-ts";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import React, { use } from "react";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page(props: any) {
  const params = use(props.params);
  useDocumentTitle("Change Seats");
  const { data: order, refetch } = useGetOrderDetailQuery(params.orderId);
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!order || !createLiveViewUrl) return <></>;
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
        <BreadcrumbsLastItem text={"Change Seats"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Change Seats"} />
      <div className={"flex flex-col gap-y-4"}>
        {order.items.map((item) => (
          <ChangeSeats
            key={item.id}
            line_item={item}
            onSuccess={() => refetch()}
          />
        ))}
      </div>
    </>
  );
}
