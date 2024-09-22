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
import { PRODUCT_TYPE_DIGITAL, PRODUCT_TYPE_EVENT } from "@models/models";
import { FaCreditCard, FaPaypal } from "react-icons/fa6";
import { isMobile } from "react-device-detect";
import Image from "next/image";

type OrderListProps = {
  orders: Order[] | undefined;
  hideTotals?: boolean;
};

const paymentLogo = (order: Order) => {
  const is_paypal = order.payments.find((p) => p.provider_id === "paypal");
  const is_stripe = order.payments.find((p) =>
    p.provider_id.includes("stripe"),
  );
  if (is_paypal) {
    return (
      <div className={"tooltip"} data-tip={"PayPal Payment"}>
        <FaPaypal className={"text-gray-500"} />
      </div>
    );
  } else if (is_stripe) {
    return (
      <span className={"tooltip"} data-tip={"Credit Card Payment"}>
        <FaCreditCard className={"mt-1 text-gray-500"} />
      </span>
    );
  }
  return <></>;
};

const itemsInfo = (order: Order) => {
  const result = order.items
    ?.filter((i) => i.variant.product.type_id === PRODUCT_TYPE_EVENT)
    .map((i) => (
      <div key={i.id} className={"flex flex-col"}>
        <div>{i.variant.product?.title}</div>
        <div>
          {formatDate2(i.variant.startsAt, {
            hide_year_if_current: true,
          })}{" "}
          ({i.quantity})
        </div>
      </div>
    ));
  const digital_result = order.items
    ?.filter((i) => i.variant.product.type_id === PRODUCT_TYPE_DIGITAL)
    .map((i) => (
      <div key={i.id} className={"flex flex-col"}>
        <div>{i.variant.product.title}</div>
      </div>
    ));
  return (
    <>
      {result}
      {digital_result}
    </>
  );
};

export default function OrderList({ orders, hideTotals }: OrderListProps) {
  if (!orders) return <div></div>;
  if (orders.length === 0) {
    return <p>No orders found.</p>;
  }

  return (
    <>
      {isMobile ? (
        <>
          {orders && orders?.length !== 0 && (
            <div className={"flex flex-col gap-y-4"}>
              {orders.map((order: Order) => (
                <React.Fragment key={`${order.id}-xs`}>
                  <div>
                    <div className={"flex gap-x-2"}>
                      <div className="avatar indicator">
                        {order.items?.length ? (
                          <div className="w-16 rounded">
                            {order.items[0].variant.product.thumbnail && (
                              <Image
                                src={order.items[0].variant.product.thumbnail}
                                alt={"Image"}
                                width={100}
                                height={100}
                              />
                            )}
                          </div>
                        ) : (
                          <div className="w-16 rounded">
                            <Image
                              src={"https://i.imgur.com/zK7SrtC.jpeg"}
                              alt={"Image"}
                              width={100}
                              height={100}
                            />
                          </div>
                        )}
                      </div>
                      <div className={"flex flex-col w-full gap-1"}>
                        <div
                          className={
                            "text-sm flex w-full justify-between items-center bg-gray-200 rounded p-0.5"
                          }
                        >
                          <div className={"font-bold link rounded p-1"}>
                            <Link href={`/admin/analytics/orders/${order.id}`}>
                              {order.display_id}
                            </Link>
                          </div>
                          {!hideTotals && (
                            <div className={"flex gap-x-1 items-center"}>
                              <div>
                                {formatAmount(
                                  order.currency_code,
                                  (order.metadata.cache as any).total,
                                )}
                              </div>
                              <div>{paymentLogo(order)}</div>
                            </div>
                          )}
                          <div>
                            {formatDate2(order.created_at, {
                              format: "MMM D, 'YY h:mm A",
                              hide_year_if_current: true,
                            })}
                          </div>
                        </div>
                        <div className={"text-sm"}>
                          <CustomerBasicInfo
                            modernDisplay={true}
                            customer={order.customer}
                          />
                        </div>
                        <div className={"text-xs"}>{itemsInfo(order)}</div>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          {orders && orders?.length !== 0 && (
            <TableWrapper>
              <thead className="bg-gray-50">
                <tr>
                  <TableColumn heading={true}>Order</TableColumn>
                  <TableColumn heading={true}>Customer</TableColumn>
                  {!hideTotals && (
                    <TableColumn heading={true}>Total</TableColumn>
                  )}
                  <TableColumn heading={true}>Options</TableColumn>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {orders.map((item: any) => (
                  <tr key={item.id}>
                    <TableColumn>
                      <TableLink href={`/admin/analytics/orders/${item.id}`}>
                        {item.display_id}
                        <div
                          className={"text-xs text-gray-500 whitespace-nowrap"}
                        >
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
                        <div className={"flex gap-x-1 items-center"}>
                          <div>
                            {formatAmount(
                              item.currency_code,
                              item.metadata.cache?.total,
                            )}
                          </div>
                          <div>{paymentLogo(item)}</div>
                        </div>
                        <div className={"text-gray-500 text-xs"}>
                          {itemsInfo(item)}
                        </div>
                      </TableColumn>
                    )}
                    <TableColumn>
                      <div className={`dropdown dropdown-end`}>
                        <label
                          tabIndex={0}
                          className={"btn btn-ghost btn-sm m-1"}
                        >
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
                            <DownloadTickets
                              orderId={item.id}
                              className={"none"}
                            />
                          </li>
                          <li>
                            <ResendTickets
                              orderId={item.id}
                              className={"none"}
                            />
                          </li>
                          <li>
                            <Link
                              href={`/admin/analytics/orders/${item.id}/swap`}
                            >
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
      )}
    </>
  );
}
