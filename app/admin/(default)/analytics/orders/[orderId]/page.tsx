"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useGetOrderDetailQuery } from "@store/apiSlice";
import { ViewOrder } from "@components/view-order";
import Link from "next/link";
import { PageName } from "@components/page-name";
import ResendTickets from "@components/resend-tickets";
import DownloadTickets from "@components/download-tickets";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import ReprocessOrderButton from "@components/reprocess-order-button";
import DeleteOrderCache from "@components/delete-order-cache";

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
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/analytics/orders"}
          text={"Manage Orders"}
        />
        <BreadcrumbsLastItem text={`Order ${order.display_id} Details`} />
      </BreadcrumbsWrapper>
      <PageName title={`Order ${order.display_id} Details`} />

      <div className={"flex flex-col gap-4"}>
        <div>
          <div
            className={"flex flex-col gap-4 sm:flex-row items-center gap-x-4"}
          >
            <div>
              {" "}
              <div className={"flex flex-col sm:flex-row gap-3 w-fit"}>
                {isRefundable && (
                  <Link
                    className={"link text-sm"}
                    href={`/admin/analytics/orders/${order.id}/refund`}
                  >
                    Start Refund
                  </Link>
                )}
                <ResendTickets className={"link text-sm"} orderId={order.id} />
                <DownloadTickets
                  className={"link text-sm"}
                  orderId={order.id}
                />
                <Link
                  className={"link text-sm"}
                  href={`/admin/analytics/orders/${order.id}/swap`}
                >
                  Swap Tickets
                </Link>
                <ReprocessOrderButton
                  id={order.id}
                  classNames={"link text-sm"}
                />
                <DeleteOrderCache id={order.id} classNames={"link text-sm"} />
                <Link
                  className={"link text-sm"}
                  href={`/admin/analytics/orders/${order.id}/change-seats`}
                >
                  Change Seats
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div>
          <ViewOrder order={order} />
        </div>
      </div>
    </>
  );
}
