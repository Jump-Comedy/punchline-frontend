"use client";
import * as React from 'react';
import {useEffect, useState} from 'react';
import {
    useDeleteDiscountMutation,
    useLazyGetDiscountsByProductIdQuery,
    useLazyGetProductQuery
} from "../../../../../../store/apiSlice";
import {isProduct} from "../../../../../../guards/isProduct";
import {Product} from "../../../../../../models/models";
import Head from "next/head";
import Link from "next/link";
import {Discount} from "@medusajs/medusa";
import {formatDate} from "../../../../../../utils/date";
import {AddDiscount} from "../../../../../../components/add-discount";
import {EditDiscount} from "../../../../../../components/edit-discount";
import {toast, ToastContainer} from 'react-toastify';
import {toastOptions} from "../../../../../../utils/toast-options";
import TableActionHeader from "../../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import TableLink from "../../../../../../components/tables/table-link";
import {EventTabs} from "../../../../../../components/event-tabs";
import {PageName} from "../../../../../../components/page-name";

export default function Page ({params}: any) {
    const [product, setProduct] = useState<Product>()
    const [discounts, setDiscounts] = useState<Discount[]>([])
    const [getDiscountsByProductId] = useLazyGetDiscountsByProductIdQuery()
    const [deleteDiscount] = useDeleteDiscountMutation()
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [discountIdBeingEdited, setDiscountIdBeingEdited] = useState("")
    const [render, setRender] = useState(0)

    const [getProduct] = useLazyGetProductQuery()


    useEffect(() => {
        if (!params.productId) return
        const load = async () => {
            const result = (await getProduct(params.productId)).data
            if (isProduct(result)) {
                setProduct(result)
            }
            const discounts = (await getDiscountsByProductId(params.productId)).data
            setDiscounts(discounts as Discount[])
        }
        load()
    }, [getProduct, render, getDiscountsByProductId, params])

    const deleteDiscountHandler = async (discountId: string) => {
        try {
            await deleteDiscount(discountId).unwrap()
            toast.success(`Promo code deleted`, toastOptions);
            setRender(r => r + 1)
        } catch (e: any) {
            console.log(e)
            toast.warning(`Problem deleting toast`, toastOptions);
        }
    }

    const editDiscountHandler = (discountId: string) => {
        setDiscountIdBeingEdited(discountId)
        setShowEditModal(true)
    }

    const addModalClose = () => {
        setShowAddModal(false)
    }

    const editModalClose = () => {
        setShowEditModal(false)
    }

    if (!product) return <div>Loading...</div>
    return <>
        <Head>
            <title>Manage Promo Codes</title>
        </Head>
        <ToastContainer/>
        <EventTabs activeId={"discounts"} product={product}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Promo Codes for {product?.title}</li>
            </ul>
        </div>
        <PageName title={"Promo Codes"}/>
        <TableActionHeader linkText={"Create Promo Code"}
                           title={"Promo Codes"}
                           onClick={(e: any) => setShowAddModal(true)}
                           description={"Promo codes for a single product."}/>

        {showAddModal && <div className={`modal cursor-pointer w-full max-w-full  ${showAddModal ? 'modal-open' : ''}`}>
            <AddDiscount onClose={addModalClose} productId={params.productId} onComplete={() => setRender(r => r+1)}/>
        </div>}
        {showEditModal && discountIdBeingEdited && <div className={`modal cursor-pointer w-full max-w-full  ${showEditModal ? 'modal-open' : ''}`}>
            <EditDiscount onClose={editModalClose} discountId={discountIdBeingEdited} onComplete={() => setRender(r => r+1)}/>
        </div>}

        {discounts.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <tr>
                    <TableColumn heading={true}>Code</TableColumn>
                    <TableColumn heading={true}>All Events</TableColumn>
                    <TableColumn heading={true}>Value</TableColumn>
                    <TableColumn heading={true}>Type</TableColumn>
                    <TableColumn heading={true}>Allocation</TableColumn>
                    <TableColumn heading={true}>Usage Limit</TableColumn>
                    <TableColumn heading={true}>Usage Count</TableColumn>
                    <TableColumn heading={true}>Date Created</TableColumn>
                    <TableColumn heading={true}>Emails</TableColumn>
                    <TableColumn heading={true}>Edit</TableColumn>
                    <TableColumn heading={true}>Delete</TableColumn>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {discounts.map(d => (
                <tr key={d.id}>
                    <TableColumn><span className={"badge"}>{d.code}</span></TableColumn>
                    <TableColumn>{d.rule.conditions.some(c => c.product_collections && c.product_collections.length !== 0) ? 'Yes' : 'No'}</TableColumn>

                    <TableColumn>{d.rule.type === 'fixed' ? d.rule.value/100 : d.rule.value}</TableColumn>
                    <TableColumn>{d.rule.type}</TableColumn>
                    <TableColumn>{d.rule.allocation}</TableColumn>
                    <TableColumn>{d.usage_limit}</TableColumn>
                    <TableColumn>{d.usage_count}</TableColumn>
                    <TableColumn>{formatDate(d.created_at as unknown as string)}</TableColumn>
                    <TableColumn><TableLink href={`/admin/events/${params.productId}/discounts/${d.id}/actions`}>Emails</TableLink></TableColumn>
                    <TableColumn><TableLink href={"#"} onClick={(e: any) => {e.preventDefault(); editDiscountHandler(d.id)}}>Edit</TableLink></TableColumn>
                    <TableColumn><TableLink href={"#"} onClick={(e: any) => {e.preventDefault(); deleteDiscountHandler(d.id)}}>Delete</TableLink></TableColumn>
                </tr>
            ))}
            </tbody>
        </TableWrapper> : <p className={"p-6"}>No promo codes exists.</p>}
    </>
}