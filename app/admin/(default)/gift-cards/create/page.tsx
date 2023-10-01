"use client"
import {PageName} from "../../../../../components/page-name";
import * as React from "react";
import GiftCardFormFields, {GiftCardValues} from "../../../../../components/gift-card-form-fields";
import {useAddGiftCardMutation} from "../../../../../store/apiSlice";
import {ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";
import {useToastErrorHandler} from "../../../../../hooks/toast-error-handler";

export default function Page() {
    const [addGiftCard] = useAddGiftCardMutation()
    const router = useRouter()

    const createHandler = useToastErrorHandler(async (values: GiftCardValues) => {
            if (values.isPass) {
                values.denominations = [{
                    value: values.price as number
                }]
            }
            const product = await addGiftCard(values).unwrap()
            router.push(`/admin/gift-cards/${product.id}/edit`)
    }, 'Gift card added')

    return <>
        <PageName title={"Create Gift Card"}/>
        <ToastContainer/>
        <GiftCardFormFields submitButtonText={"Create Gift Card"} onSubmit={createHandler} initialValues={ {
        isPass: false,
        status: 'draft',
        title: '',
        description: '',
        thumbnail: 'https://i.imgur.com/lfMwt5s.png',
        denominations: [{value: 50}]
    } } />
    </>
}