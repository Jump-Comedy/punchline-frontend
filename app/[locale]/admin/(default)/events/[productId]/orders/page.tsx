"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useLazyGetOrdersByProductIdQuery } from "@store/apiSlice";
import { Order } from "@medusajs/medusa";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useDocumentTitle } from "usehooks-ts";
import OrderList from "@components/order-list";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  useDocumentTitle("Orders");
  const [getOrdersByProductId] = useLazyGetOrdersByProductIdQuery();
  const [orders, setOrders] = useState<Order[]>([]);
  const { product } = useProduct(params.productId);
  const { createLiveViewUrl } = useLiveViewUrl();

  useEffect(() => {
    const load = async () => {
      const orders = (await getOrdersByProductId(params.productId)).data;
      setOrders(orders as Order[]);
    };

    load();
  }, [getOrdersByProductId, params.productId]);

  if (!product || !orders || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Orders for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Event Orders"}>
        <EventTabs activeId={"orders"} product={product} />
      </PageNameNew>

      <OrderList orders={orders} />
    </>
  );
}
