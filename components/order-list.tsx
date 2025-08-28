"use client";
import { formatAmount } from "../utils/price";
import { Order } from "@medusajs/medusa";
import { formatDate } from "@jumpcomedy/utils";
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
};

const getTotal = (order: Order) => {
  if (order.total !== undefined) {
    return order.total;
  } else if ((order.metadata as any).cache?.total) {
    return (order.metadata as any).cache?.total;
  } else {
    return 0;
  }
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
    .filter((i) => i.variant.product.type_id === PRODUCT_TYPE_EVENT)
    .map((i) => (
      <div key={i.id} className={"flex flex-col"}>
        <div>{i.variant.product?.title}</div>
        <div>
          {formatDate(i.variant.startsAt, {
            hide_year_if_current: true,
          })}{" "}
          ({i.quantity})
        </div>
      </div>
    ));
  const digital_result = order.items
    .filter((i) => i.variant.product.type_id === PRODUCT_TYPE_DIGITAL)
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

export default function OrderList({ orders }: OrderListProps) {
  if (!orders) return <div></div>;
  if (orders.length === 0) {
    return <p>No orders found.</p>;
  }

  return (
    <>
      <>
        {orders && orders?.length !== 0 && (
          <div className={"flex flex-col gap-y-4"}>
            {orders.map((order: Order) => (
              <React.Fragment key={`${order.id}-xs`}>
                <div>
                  <div className={"flex gap-x-2"}>
                    <div className="avatar indicator">
                      <div className={`${isMobile ? "w-16" : "w-24"} rounded`}>
                        {order.items?.length &&
                          order.items[0].variant.product.thumbnail && (
                            <Image
                              src={
                                order.items[0].variant.thumbnail
                                  ? order.items[0].variant.thumbnail
                                  : order.items[0].variant.product.thumbnail
                              }
                              alt={"Image"}
                              width={100}
                              height={100}
                            />
                          )}
                      </div>
                    </div>
                    <div className={"flex flex-col w-full gap-1"}>
                      <div
                        className={
                          "text-sm flex w-full justify-between items-center bg-gray-200 rounded p-0.5"
                        }
                      >
                        <div
                          className={
                            "flex justify-between sm:justify-start w-full text-sm items-center sm:gap-x-4"
                          }
                        >
                          <div className={"font-bold link rounded p-1"}>
                            <Link href={`/admin/analytics/orders/${order.id}`}>
                              {order.display_id}
                            </Link>
                          </div>
                          <div className={"flex gap-x-1 items-center"}>
                            <div>
                              {formatAmount(
                                order.currency_code,
                                getTotal(order),
                              )}
                            </div>
                            <div>{paymentLogo(order)}</div>
                          </div>
                          <div>
                            {formatDate(order.created_at, {
                              format: "MMM D, 'YY h:mm A",
                              hide_year_if_current: true,
                            })}
                          </div>
                        </div>
                        <div className={"hidden sm:block"}>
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
                                  href={`/admin/analytics/orders/${order.id}/refund`}
                                >
                                  Start Refund
                                </Link>
                              </li>
                              <li>
                                <DownloadTickets
                                  orderId={order.id}
                                  className={"none"}
                                />
                              </li>
                              <li>
                                <ResendTickets
                                  orderId={order.id}
                                  className={"none"}
                                />
                              </li>
                              <li>
                                <Link
                                  href={`/admin/analytics/orders/${order.id}/swap`}
                                >
                                  Swap Tickets
                                </Link>
                              </li>
                            </ul>
                          </div>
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
    </>
  );
}
