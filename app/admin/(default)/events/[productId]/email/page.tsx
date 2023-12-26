"use client"
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {
    useGetProductQuery,
    useLazyGetCustomerCountByVariantIdQuery,
    useLazyGetProductsToManageQuery,
    useSendEmailByProductVariantMutation
} from "../../../../../../store/apiSlice";
import {Product} from "@medusajs/medusa";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {useAppDispatch} from "../../../../../../store/store";
import {EventListFilterTypes, ProductVariant} from "../../../../../../models/models";
import {TextInput} from "../../../../../../components/forms/text-input";
import {addError, addSuccess} from "../../../../../../store/messages-slice";
import Link from "next/link";
import {getVariantDisplayTitle} from "../../../../../../components/variant-info";
import {EventTabs} from "../../../../../../components/event-tabs";
import {selectAccount} from "../../../../../../store/account-slice";
import {useSelector} from "react-redux";
import {PageNameNew} from "../../../../../../components/page-name-new";

type SendEmailValues = {
    productId: string
    variantId: string
    subject: string
    body: string
    replyTo: string

}
export default function Page({params}: any) {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [getEmailCountByVariantId] = useLazyGetCustomerCountByVariantIdQuery()
    const [sendEmailByProductVariant] = useSendEmailByProductVariantMutation()
    const [products, setProducts] = useState<Product[]>([])
    const [variants, setVariants] = useState<ProductVariant[]>()
    const [emailCount, setEmailCount] = useState()
    const dispatch = useAppDispatch();
    const {data: product} = useGetProductQuery(params.productId)
    const account = useSelector(selectAccount)


    const sendEmail = async (values: SendEmailValues) => {
        try {
            await sendEmailByProductVariant(values).unwrap()
            dispatch(addSuccess("Email sent"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    const setSelectedProduct = useCallback((productId: string) => {
       const p = products.find(p => p.id === productId)
        if (p) {
            setVariants(p.variants)
        }
    }, [products])

    useEffect(() => {
        if (!account) return
        setSelectedProduct(params.productId)
        const load = async () => {
            const products = await getProducts({offset: 0, limit: 25, accountId: account.id, filterType: EventListFilterTypes.SHOW_ALL})
            setProducts(products.data?.items as Product[])
        }
        load()
    }, [getProducts, params.productId, products, account, setSelectedProduct])

    if (!products) return <>Loading...</>

    async function showEmailByVariantId(variantId: string) {
        if (variantId === "Select a Show") {
            setEmailCount(undefined)
        } else {
            const emailCount = await getEmailCountByVariantId(variantId)
            setEmailCount(emailCount.data.emailCount)
        }
    }

    if (!product) return <div>Loading...</div>
    return <>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Send Email</li>
            </ul>
        </div>
        <PageNameNew title={"Send Email"}><EventTabs activeId={"email"} product={product}/></PageNameNew>

        <Formik initialValues={{
        body: '',
        subject: '',
        variantId: '',
        replyTo: '',
        productId: params.productId
    }} onSubmit={sendEmail}>{props => <Form>
        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <SelectInput label="Select an Event" className="select select-bordered"
                             name="productId" optionDisplayField="title"
                             onChange={(e: any) => {setSelectedProduct(e.target.value); props.values.productId = e.target.value}}
                             optionValueField="id" defaultDisplay="Select an Event"
                             options={products}/>
            </div>
        </div>

        {variants && <><div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <SelectInput label="Select a Show" className="select select-bordered"
                             name="variantId" optionDisplayField={(v: ProductVariant) => getVariantDisplayTitle(v)}
                             onChange={(e: any) => {showEmailByVariantId(e.target.value); props.values.variantId = e.target.value}}
                             optionValueField="id" defaultDisplay="Select a Show"
                             options={variants}/>
            </div>
        </div>

            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Reply To Email" name="replyTo" type="text"
                               className="input input-bordered w-full max-w-xs"/>
                </div>
            </div>

        {emailCount && <div className="mb-6">
                <div className="badge badge-primary">You are sending an email to {emailCount} recipients</div>
            </div> }

        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <TextInput label="Subject" name="subject" type="text"
                           className="input input-bordered w-full max-w-xs"/>
            </div>
        </div>

        <div className="mb-6">
            <div className="form-control">
                <TextInput label="Content" name="body" textarea
                           className="textarea textarea-bordered h-48"/>
            </div>
        </div>
            <div className="mb-6">
                <button className="btn btn-active" type="submit">Send Email</button>
            </div>
        </>}
       </Form>}
    </Formik></>
}
