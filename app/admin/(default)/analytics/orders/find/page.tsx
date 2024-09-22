"use client";
import { OrderTabs } from "@components/order-tabs";
import { PageName } from "@components/page-name";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";
import { useState } from "react";
import { useLazyFindOrdersQuery } from "@store/apiSlice";
import { Order } from "@medusajs/medusa";
import OrderList from "@components/order-list";
import { useDocumentTitle } from "usehooks-ts";

export type FindOrderValues = {
  orderDisplayId: string;
  customerEmail: string;
};
export default function Page() {
  useDocumentTitle("Find Order");

  const [findOrders] = useLazyFindOrdersQuery();
  const [orders, setOrders] = useState<Order[]>();

  return (
    <div>
      <OrderTabs activeId={"find-order"} />
      <PageName title={"Find Order"} />

      <p className={"mt-2 text-sm text-gray-700"}>
        You can look up an order using an Order ID, customer email, or customer
        name. If you provide information in multiple fields, the search will
        match results against all of them.
      </p>
      <Formik
        initialValues={{
          orderDisplayId: "",
          customerEmail: "",
          customerName: "",
        }}
        onSubmit={async (values: FindOrderValues) => {
          try {
            const orders = await findOrders(values).unwrap();
            setOrders(orders.items as Order[]);
          } catch (e: any) {}
        }}
      >
        {(props) => (
          <Form>
            <div className={"flex flex-col gap-4 max-w-xs"}>
              <TextInput label="Order ID" name="orderDisplayId" type="text" />
              <TextInput
                label="Customer Email"
                name="customerEmail"
                type="text"
              />
              <TextInput
                label="Customer Name"
                name="customerName"
                type="text"
              />

              <div>
                <button className={"btn btn-primary"} type="submit">
                  Find Orders
                </button>
              </div>
            </div>
            <div className={"mt-4"}>
              <OrderList orders={orders} hideTotals={true} />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
