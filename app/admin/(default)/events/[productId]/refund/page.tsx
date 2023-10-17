"use client"
import {useCreateMassRefundForProductMutation, useGetProductQuery} from "../../../../../../store/apiSlice";
import {PageName} from "../../../../../../components/page-name";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";
import {useRouter} from "next/navigation";
import {ToastContainer} from "react-toastify";
import Link from "next/link";
import * as React from "react";

export default function Page({params}: any) {
    const {data: product} = useGetProductQuery(params.productId)
    const [createMassRefundForProduct] = useCreateMassRefundForProductMutation()
    const router = useRouter()
    const handler = useToastErrorHandler(async () => {
        const batchJob = await createMassRefundForProduct(product?.id as string).unwrap()
        router.push(`/admin/events/${product?.id}/refund/${batchJob.id}`)
    }, "Mass refund initiated")
    if (!product) return <div>Loading...</div>
    return <>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Mass Refund</li>
            </ul>
        </div>
        <PageName title={`Mass Refund for ${product.title}`}/>
        <ToastContainer/>
        <p className={"mb-4"}>
            You are about to refund all orders for this event. This cannot be undone. If you are sure, click the button below.
        </p>
        <button className={"btn btn-primary"} onClick={handler}>Create Mass Refund</button>

    </>
}