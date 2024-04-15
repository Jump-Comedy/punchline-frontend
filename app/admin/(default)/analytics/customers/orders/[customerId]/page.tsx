"use client";
import { useState } from "react";
import { Order } from "@medusajs/medusa";
import { useLazyGetOrdersByCustomerIdQuery } from "../../../../../../../store/apiSlice";
import OrderList from "../../../../../../../components/order-list";
import Head from "next/head";
import {
  PaginationInput,
  usePagination,
} from "../../../../../../../hooks/pagination";
import { PageName } from "../../../../../../../components/page-name";

export default function Page({ params }: any) {
  const [getOrdersByCustomerId] = useLazyGetOrdersByCustomerIdQuery();
  const [orders, setOrders] = useState<Order[]>();

  const loadItems = async (input: PaginationInput) => {
    if (!params.customerId) return;
    const result = await getOrdersByCustomerId({
      input,
      customerId: params.customerId,
    });
    setOrders(result.data?.items);
    initialize(result.data?.count as number);
  };
  const { pageCount, initialize, handlePageChange } = usePagination({
    loadItems,
    dependencies: [params.customerId],
  });

  if (!pageCount || !orders || orders.length === 0) return <></>;
  return (
    <>
      <Head>
        <title>Orders for Customer</title>
      </Head>
      <PageName title={"Customer Orders"} />
      <OrderList orders={orders} />
    </>
  );
}
