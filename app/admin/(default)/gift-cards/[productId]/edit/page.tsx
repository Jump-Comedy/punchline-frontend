"use client"
import {PageName} from "../../../../../../components/page-name";
import * as React from "react";
import GiftCardFormFields, {GiftCardValues} from "../../../../../../components/gift-card-form-fields";
import {useUpdateGiftCardMutation} from "../../../../../../store/apiSlice";
import {useRouter} from "next/navigation";
import {validateImage} from "../../../../../../utils/validate-image";
import {useMedusa} from "../../../../../../hooks/medusa";
import {useAppDispatch} from "../../../../../../store/store";
import useProduct from "../../../../../../hooks/product";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";

export default function Page({params}: any) {

    const product = useProduct(params.productId)
    const router = useRouter()
    const [updateGiftCard] = useUpdateGiftCardMutation()
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()
    const updateHandler = useToastErrorHandler(async (values: GiftCardValues) => {
            if ( !(await validateImage(dispatch, medusa, values)) ) return
            if (values.isPass) {
                values.denominations[0].value = values.price as number
            }
            await updateGiftCard(values).unwrap()
            router.push("/admin/gift-cards")
    }, 'Gift card updated')

    if (!product) return <div>Loading...</div>
    return <>
        <PageName title={"Update Gift Card"}/>
        <GiftCardFormFields submitButtonText={"Update Gift Card"} onSubmit={updateHandler} initialValues={ {
            isPass: product.isPass,
            price: product.variants[0].prices[0].amount,
            passStartsAt: product.passStartsAt ? new Date(product.passStartsAt) : undefined,
            passEndsAt: product.passEndsAt ? new Date(product.passEndsAt) : undefined,
            id: product.id,
            status: product.status,
            title: product.title,
            handle: product.handle as string,
            description: product.description as string,
            thumbnail: product.thumbnail as string,
            productCategoryIds: product.giftCardProductCategoryRestrictions.map(p => p.productCategory.id),
            denominations: product.variants.map(v => ({id: v.id, value: v.prices[0].amount})),
        } }/>
    </>
}