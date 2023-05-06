"use client";
import * as React from 'react';
import {useEffect, useState} from 'react';
import {
    useDeleteDiscountMutation,
    useLazyGetDiscountsByProductIdQuery,
    useLazyGetProductQuery
} from "../../../../../store/apiSlice";
import {isProduct} from "../../../../../guards/isProduct";
import {Product} from "../../../../../models/models";
import Head from "next/head";
import Link from "next/link";
import {Discount} from "@medusajs/medusa";
import {formatDate} from "../../../../../utils/date";
import {AddDiscount} from "../../../../../components/add-discount";
import {EditDiscount} from "../../../../../components/edit-discount";
import {toast, ToastContainer} from 'react-toastify';
import {toastOptions} from "../../../../../utils/toast-options";
import {PageName} from "../../../../../components/page-name";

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
        console.log("params a", params)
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
    }, [getProduct, render])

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

    return <>
        <Head>
            <title>Manage Promo Codes</title>
        </Head>
        <PageName title={"Manage Promo Codes"}/>
        <ToastContainer/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Promo Codes for {product?.title}</li>
            </ul>
        </div>
        {<button className={"float-right mb-6 btn btn-accent"} onClick={e => setShowAddModal(true)}>Create Promo Code</button>}


        {showAddModal && <div className={`modal cursor-pointer w-full max-w-full  ${showAddModal ? 'modal-open' : ''}`}>
            <AddDiscount onClose={addModalClose} productId={params.productId} onComplete={() => setRender(r => r+1)}/>
        </div>}
        {showEditModal && discountIdBeingEdited && <div className={`modal cursor-pointer w-full max-w-full  ${showEditModal ? 'modal-open' : ''}`}>
            <EditDiscount onClose={editModalClose} discountId={discountIdBeingEdited} onComplete={() => setRender(r => r+1)}/>
        </div>}

        {discounts.length !== 0 ? <div className="overflow-x-auto w-full">
            <table className="table w-full">
            <thead>
                <tr>
                    <th>Code</th>
                    <th>Value</th>
                    <th>Type</th>
                    <th>Allocation</th>
                    <th>Date Created</th>
                    <th>Edit</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
            {discounts.map(d => (
                <tr key={d.id}>
                    <td><span className={"badge"}>{d.code}</span></td>
                    <td>{d.rule.type === 'fixed' ? d.rule.value/100 : d.rule.value}</td>
                    <td>{d.rule.type}</td>
                    <td>{d.rule.allocation}</td>
                    <td>{formatDate(d.created_at as unknown as string)}</td>
                    <td><button onClick={() => editDiscountHandler(d.id)} className={"btn btn-secondary"}>Edit</button></td>
                    <td><button onClick={() => deleteDiscountHandler(d.id)} className={"btn btn-error"}>Delete</button></td>
                </tr>
            ))}
            </tbody>
            </table></div> : <p className={"p-6"}>No promo codes exists.</p>}
    </>
}