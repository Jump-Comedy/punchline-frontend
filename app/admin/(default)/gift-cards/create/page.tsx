"use client"
import {PageName} from "../../../../../components/page-name";
import * as React from "react";
import GiftCardFormFields, {GiftCardValues} from "../../../../../components/gift-card-form-fields";
import {useAddGiftCardMutation} from "../../../../../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {useRouter} from "next/navigation";

export default function Page() {
    const [addGiftCard] = useAddGiftCardMutation()
    const router = useRouter()

    async function createHandler(values: GiftCardValues) {
        try {
            if (values.isPass) {
                values.denominations = [{
                    value: values.price as number
                }]
            }
            const product = await addGiftCard(values).unwrap()
            toast.success("Gift card added", toastOptions)
            router.push(`/admin/gift-cards/${product.id}/edit`)
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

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