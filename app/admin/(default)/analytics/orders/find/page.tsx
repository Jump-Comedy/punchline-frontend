"use client";
import {OrderTabs} from "../../../../../../components/order-tabs";
import {PageName} from "../../../../../../components/page-name";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../../../components/forms/text-input";
import * as React from "react";
import {useState} from "react";
import {useLazyFindOrdersQuery} from "../../../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import OrderList from "../../../../../../components/order-list";

export type FindOrderValues = {
    orderDisplayId: string
    customerEmail: string
}
export default function Page() {

    const [findOrders] = useLazyFindOrdersQuery();
    const [orders, setOrders] = useState<Order[]>()

    return <div>
        <PageName title={"Find Order"}/>
        <OrderTabs activeId={"find-order"}/>

        <p className={"mt-2 text-sm text-gray-700"}>
            You can use an Order ID or a customer email to look up an order.
        </p>
        <Formik initialValues={ { orderDisplayId: '', customerEmail: '' } } onSubmit={async (values: FindOrderValues) => {
            try {
                const orders = await findOrders(values).unwrap()
                setOrders(orders.items as Order[])
            } catch (e: any) {

            }
        }
        }>{props =>
            <Form>
                <div className="mt-10 gap-x-6 gap-y-8 flex items-end">
                <TextInput label="Order ID" name="orderDisplayId" type="text" />
                <TextInput label="Customer Email" name="customerEmail" type="text" />

                <div className="">
                    <button className="w-32 inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm" type="submit">Find Orders</button>
                </div>

                </div>
                <OrderList orders={orders} hideTotals={true}/>
            </Form>}
            </Formik>
    </div>
        }