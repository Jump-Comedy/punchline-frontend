import {NextPageWithLayout} from "../../_app";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import * as React from "react";
import {useLazyGetProductsToManageQuery, useSendEmailByProductVariantMutation} from "../../../store/apiSlice";
import {Product} from "@medusajs/medusa";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../components/forms/select-input";
import {useAppDispatch} from "../../../store/store";
import {ProductVariant} from "../../../models/models";
import {TextInput} from "../../../components/forms/text-input";
import {addError, addSuccess} from "../../../store/messages-slice";

type SendEmailValues = {
    productId: string
    variantId: string
    subject: string
    body: string
    replyTo: string

}
const Page: NextPageWithLayout = () => {
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [sendEmailByProductVariant] = useSendEmailByProductVariantMutation()
    const [products, setProducts] = useState<Product[]>([])
    const [variants, setVariants] = useState<ProductVariant[]>()
    const dispatch = useAppDispatch();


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
        const load = async () => {
            const products = await getProducts()
            setProducts(products.data as Product[])
        }
        load()
    }, [getProducts])

    if (!products) return <>Loading...</>

    return <Formik initialValues={{
        body: '',
        subject: '',
        variantId: '',
        replyTo: '',
        productId: ''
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
                <SelectInput label="Select an Event" className="select select-bordered"
                             name="variantId" optionDisplayField="title"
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

        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <TextInput label="Subject" name="subject" type="text"
                           className="input input-bordered w-full max-w-xs"/>
            </div>
        </div>

        <div className="mb-6">
            <div className="form-control">
                <TextInput label="Content" name="body" textarea
                           className="textarea textarea-bordered h-24"/>
            </div>
        </div>
            <div className="mb-6">
                <button className="btn btn-active" type="submit">Send Email</button>
            </div>
        </>}
       </Form>}
    </Formik>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Send Event Emails"}>
            {page}
        </AdminLayout>
    )
}