"use client";
import { formatAmount } from "../utils/price";
import { Order } from "@medusajs/medusa";
import { formatDate2 } from "../utils/date";
import CustomerBasicInfo from "./customer-basic-info";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import * as React from "react";
import TableLink from "./tables/table-link";
import ResendTickets from "./resend-tickets";
import DownloadTickets from "./download-tickets";
import Link from "next/link";

type OrderListProps = {
  orders: Partial<Order>[] | undefined;
  hideTotals?: boolean;
};

const itemsInfo = (order: Order) => {
  const result = order.items.map((i) => (
    <div key={i.id} className={"flex flex-col"}>
      <div>{i.variant.product?.title}</div>
      <div>
        {formatDate2(i.variant.startsAt, {
          hide_year_if_current: true,
        })}{" "}
        - {i.quantity}
      </div>
    </div>
  ));
  return <>{result}</>;
};

export default function OrderList({ orders, hideTotals }: OrderListProps) {
  if (!orders) return <div></div>;
  if (orders.length === 0) {
    return <p>No orders found.</p>;
  }

  return (
    <>
      {orders && orders?.length !== 0 && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Order</TableColumn>
              <TableColumn heading={true}>Customer</TableColumn>
              {!hideTotals && <TableColumn heading={true}>Total</TableColumn>}
              <TableColumn heading={true}>Options</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {orders.map((item: any) => (
              <tr key={item.id}>
                <TableColumn>
                  <TableLink href={`/admin/analytics/orders/${item.id}`}>
                    {item.display_id}
                    <div className={"text-xs text-gray-500 whitespace-nowrap"}>
                      {formatDate2(item.created_at, {
                        format: "MMM D, 'YY h:mm A",
                        hide_year_if_current: true,
                      })}
                    </div>
                  </TableLink>
                </TableColumn>
                <TableColumn>
                  <Link
                    href={`/admin/analytics/customers/orders/${item.customer?.id}`}
                  >
                    <CustomerBasicInfo
                      modernDisplay={true}
                      customer={item.customer}
                    />
                  </Link>
                </TableColumn>
                {!hideTotals && (
                  <TableColumn>
                    {formatAmount(item.currency_code, item.total)}
                    <div className={"text-gray-500 text-xs"}>
                      {itemsInfo(item)}
                    </div>
                  </TableColumn>
                )}
                <TableColumn>
                  <div className={`dropdown dropdown-end`}>
                    <label tabIndex={0} className={"btn btn-ghost btn-sm m-1"}>
                      Options
                    </label>
                    <ul
                      tabIndex={0}
                      className="dropdown-content z-[1000] menu p-2 shadow bg-base-200 rounded-box w-64"
                    >
                      <li>
                        <Link
                          href={`/admin/analytics/orders/${item.id}/refund`}
                        >
                          Start Refund
                        </Link>
                      </li>
                      <li>
                        <DownloadTickets orderId={item.id} className={"none"} />
                      </li>
                      <li>
                        <ResendTickets orderId={item.id} className={"none"} />
                      </li>
                      <li>
                        <Link href={`/admin/analytics/orders/${item.id}/swap`}>
                          Swap Tickets
                        </Link>
                      </li>
                    </ul>
                  </div>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}
    </>
  );
}
