"use client"
import {useGetPublicProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import ProductSalesSummaryTable from "../../../../../components/product-sales-summary-table";

export default function Page({params}: any) {
    const {data: items} = useGetPublicProductSalesSummaryQuery(params.encryptedProductId)
    if (!items) return <div>Loading..</div>
    return <div>
        <div className="overflow-x-auto"><ProductSalesSummaryTable items={items}/></div>
    </div>
}