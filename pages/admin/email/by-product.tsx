import {NextPageWithLayout} from "../../_app";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {
    useLazyGetEmailCountByVariantIdQuery,
    useLazyGetProductsToManageQuery,
    useSendEmailByProductVariantMutation
} from "../../../store/apiSlice";
import {Product} from "@medusajs/medusa";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../components/forms/select-input";
import {useAppDispatch} from "../../../store/store";
import {ProductVariant} from "../../../models/models";
import {TextInput} from "../../../components/forms/text-input";
import {addError, addSuccess} from "../../../store/messages-slice";
import {useRouter} from "next/router";
import Link from "next/link";
import {getVariantDisplayTitle} from "../../../components/variant-info";

type SendEmailValues = {
    productId: string
    variantId: string
    subject: string
    body: string
    replyTo: string

}
const Page: NextPageWithLayout = () => {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [getEmailCountByVariantId] = useLazyGetEmailCountByVariantIdQuery()
    const [sendEmailByProductVariant] = useSendEmailByProductVariantMutation()
    const [products, setProducts] = useState<Product[]>([])
    const [variants, setVariants] = useState<ProductVariant[]>()
    const [emailCount, setEmailCount] = useState()
    const dispatch = useAppDispatch();
    const router = useRouter()
    const { productId } = router.query


    const sendEmail = async (values: SendEmailValues) => {
        try {
            await sendEmailByProductVariant(values).unwrap()
            dispatch(addSuccess("Email sent"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    const setSelectedProduct = (productId: string) => {
       const p = products.find(p => p.id === productId)
        if (p) {
            setVariants(p.variants)
        }
    }

    useEffect(() => {
        if (productId) {
            setSelectedProduct(productId as string)
        }
        const load = async () => {
            const products = await getProducts()
            setProducts(products.data as Product[])
        }
        load()
    }, [getProducts, productId, products])

    if (!products) return <>Loading...</>

    async function showEmailByVariantId(variantId: string) {
        if (variantId === "Select a Show") {
            setEmailCount(undefined)
        } else {
            const emailCount = await getEmailCountByVariantId(variantId)
            setEmailCount(emailCount.data.emailCount)
        }
    }

    return <>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Send Email</li>
            </ul>
        </div>

        <Formik initialValues={{
        body: '',
        subject: '',
        variantId: '',
        replyTo: '',
        productId: productId ? productId as string : ''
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
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Send Event Emails"}>
            {page}
        </AdminLayout>
    )
}