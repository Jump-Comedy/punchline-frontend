import AdminLayout from "../../../../components/layout/admin-layout";
import {useGetOrdersQuery} from "../../../../store/apiSlice";
import OrderList from "../../../../components/order-list";

export default function OrderSummary() {
    const {
        data: paginatedList = {
            items: []
        },
    }  = useGetOrdersQuery()

    if (!paginatedList.items || paginatedList.items.length === 0) return <></>
    return <AdminLayout><OrderList orders={paginatedList.items}/></AdminLayout>
}