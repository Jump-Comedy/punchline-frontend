"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  useGetProductQuery,
  useLazyGetOrdersByProductIdQuery,
} from "../../../../../../store/apiSlice";
import { Order } from "@medusajs/medusa";
import { formatDate } from "../../../../../../utils/date";
import { getVariantShowtimeOnly } from "../../../../../../components/variant-info";
import Link from "next/link";
import CustomerBasicInfo from "../../../../../../components/customer-basic-info";
import TableActionHeader from "../../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import TableLink from "../../../../../../components/tables/table-link";
import { EventTabs } from "../../../../../../components/event-tabs";
import { PageNameNew } from "../../../../../../components/page-name-new";
import DownloadTickets from "../../../../../../components/download-tickets";
import ResendTickets from "../../../../../../components/resend-tickets";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

const itemsInfo = (order: Order) => {
  const result = order.items.map((i) => (
    <div key={i.id}>
      {getVariantShowtimeOnly(i.variant)}{" "}
      <span className={"badge"}>{i.quantity}</span>
    </div>
  ));
  return <>{result}</>;
};
export default function Page({ params }: any) {
  const [getOrdersByProductId] = useLazyGetOrdersByProductIdQuery();
  const [orders, setOrders] = useState<Order[]>([]);
  const { data: product } = useGetProductQuery(params.productId);

  useEffect(() => {
    const load = async () => {
      const orders = (await getOrdersByProductId(params.productId)).data;
      setOrders(orders as Order[]);
    };

    load();
  }, [getOrdersByProductId, params.productId]);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Orders for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Event Orders"}>
        <EventTabs activeId={"orders"} product={product} />
      </PageNameNew>

      <TableActionHeader
        title={"Orders"}
        description={"Orders for a single event"}
      />
      {orders && orders.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Order ID</TableColumn>
              <TableColumn heading={true}>Download Tickets</TableColumn>
              <TableColumn heading={true}>Send Customer Tickets</TableColumn>
              <TableColumn heading={true}>Customer</TableColumn>
              <TableColumn heading={true}>Showtime/Qty</TableColumn>
              <TableColumn heading={true}>Order Date</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {orders.map((o) => (
              <tr key={o.id}>
                <TableColumn>
                  <TableLink href={`/admin/analytics/orders/${o.id}`}>
                    {o.display_id}
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  <DownloadTickets orderId={o.id} />
                </TableColumn>
                <TableColumn>
                  <ResendTickets orderId={o.id} />
                </TableColumn>
                <TableColumn>
                  <TableLink
                    href={`/admin/analytics/customers/orders/cus_01H01TC677TKC7GENHDCJB2F35`}
                  >
                    <CustomerBasicInfo customer={o.customer} />
                  </TableLink>
                </TableColumn>
                <TableColumn>{itemsInfo(o)}</TableColumn>
                <TableColumn>
                  {formatDate(o.created_at as unknown as string)}
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <div>No orders found</div>
      )}
    </>
  );
}
