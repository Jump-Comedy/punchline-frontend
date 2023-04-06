import * as React from 'react';
import {ReactElement, useEffect, useState} from 'react';
import {
    useDeleteDiscountMutation,
    useLazyGetDiscountsByProductIdQuery,
    useLazyGetProductQuery,
    useUpdateDiscountMutation
} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {addError, addSuccess} from "../../../../store/messages-slice";
import {useRouter} from "next/router";
import {isProduct} from "../../../../guards/isProduct";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import {Product} from "../../../../models/models";
import Head from "next/head";
import {scrollToTop} from "../../../../utils/scroll-to-top";
import Link from "next/link";
import {Discount} from "@medusajs/medusa";
import {formatDate} from "../../../../utils/date";
import {AddDiscount} from "../../../../components/add-discount";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {productId} = router.query
    const [product, setProduct] = useState<Product>()
    const [discounts, setDiscounts] = useState<Discount[]>([])
    const [getDiscountsByProductId] = useLazyGetDiscountsByProductIdQuery()
    const [deleteDiscount] = useDeleteDiscountMutation()
    const [updateDiscount] = useUpdateDiscountMutation()

    const [getProduct] = useLazyGetProductQuery()
    const dispatch = useAppDispatch()


    useEffect(() => {
        if (!productId) return;
        const load = async () => {
            const result = (await getProduct(productId as string)).data
            if (isProduct(result)) {
                setProduct(result)
            }
            const discounts = (await getDiscountsByProductId(productId as string)).data
            setDiscounts(discounts as Discount[])
        }
        load()
    }, [productId, getProduct])

    const deleteDiscountHandler = async (discountId: string) => {
        try {
            await deleteDiscount(discountId).unwrap()
            dispatch(addSuccess("Promo code deleted successfully"))
            scrollToTop()
        } catch (e: any) {
            dispatch(addError(e.data.error))
            scrollToTop()
        }
    }

    return <>
        <Head>
            <title>Manage Promo Codes</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Promo Codes for {product?.title}</li>
            </ul>
        </div>
        <AddDiscount productId={productId as string}/>

        {discounts.length !== 0 ? <div className="overflow-x-auto">
            <table className="table w-full">
            <thead>
                <tr>
                    <th>Code</th>
                    <th>Value</th>
                    <th>Type</th>
                    <th>Allocation</th>
                    <th>Description</th>
                    <th>Date Created</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
            {discounts.map(d => (
                <tr key={d.id}>
                    <td><span className={"badge"}>{d.code}</span></td>
                    <td>{d.rule.value}</td>
                    <td>{d.rule.type}</td>
                    <td>{d.rule.allocation}</td>
                    <td>{d.rule.description}</td>
                    <td>{formatDate(d.created_at as unknown as string)}</td>
                    <td><button onClick={() => deleteDiscountHandler(d.id)} className={"btn btn-error"}>Delete</button></td>
                </tr>
            ))}
            </tbody>
            </table></div> : <p className={"p-6"}>No discounts exists.</p>}
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Edit Event"}>
            {page}
        </AdminLayout>
    )
}
