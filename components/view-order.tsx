import {Order} from "@medusajs/medusa";
import OrderItems from "./order-items";
import OrderTotals from "./order-totals";

type ViewOrderProps = {
    order: Order
}
export function ViewOrder({order}: ViewOrderProps) {
    return <main className="bg-white px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8 lg:py-32">
        <div className="max-w-3xl mx-auto">

            <div className="overflow-x-auto">
                <table className="table table-zebra w-full">
                    <tr>
                        <th>
                            Order Number
                        </th>
                        <th>
                            {order.display_id}
                        </th>
                    </tr>
                    <tr>
                        <th>
                            Customer
                        </th>
                        <td>
                            {order.email}
                        </td>
                    </tr>
                </table>
            </div>
            <section aria-labelledby="order-heading" className="mt-10 border-t border-gray-200">
                <h3 className="sr-only">Items</h3>
                <OrderItems order={order}/>
                <div className="sm:ml-40 sm:pl-6">
                    <h3 className="sr-only">Summary</h3>
                    <OrderTotals order={order}/>
                </div>
            </section>
        </div>
    </main>
}