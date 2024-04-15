"use client";
import { useEffect, useState } from "react";
import { useGetOrderDetailQuery } from "../../../../../../store/apiSlice";
import Head from "next/head";
import { ViewOrder } from "../../../../../../components/view-order";
import Link from "next/link";
import { PageName } from "../../../../../../components/page-name";
import ResendTickets from "../../../../../../components/resend-tickets";
import DownloadTickets from "../../../../../../components/download-tickets";
import * as React from "react";

export default function Page({ params }: any) {
  const { data: order } = useGetOrderDetailQuery(params.orderId);
  const [isRefundable, setIsRefundable] = useState(false);

  useEffect(() => {
    if (!order) return;
    setIsRefundable(!order.items.some((i) => i.fulfilled_quantity === null));
  }, [order, params.orderId]);
  if (!order) return <></>;
  return (
    <>
      <Head>
        <title>Order #{order.id}</title>
      </Head>
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/analytics/orders"}>Orders</Link>
          </li>
          <li>Order #{order.display_id} Details</li>
        </ul>
      </div>
      <PageName title={"Order Details"} />

      <div className={"flex flex-col gap-y-2 w-fit"}>
        {isRefundable && (
          <Link
            className={"btn btn-accent"}
            href={`/admin/analytics/orders/${order.id}/refund`}
          >
            Start Refund
          </Link>
        )}
        <ResendTickets className={"btn btn-accent"} orderId={order.id} />
        <DownloadTickets className={"btn btn-accent"} orderId={order.id} />
        <Link
          className={"btn btn-accent"}
          href={`/admin/analytics/orders/${order.id}/swap`}
        >
          Swap Tickets
        </Link>
      </div>
      <ViewOrder order={order} />
    </>
  );
}
