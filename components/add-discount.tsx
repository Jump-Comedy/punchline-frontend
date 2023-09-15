"use client"
import {useAddDiscountByProductIdMutation} from "../store/apiSlice";
import * as React from "react";
import {DiscountFormFields, DiscountValues, multiplyDiscountAmountsBy100} from "./discount-form-fields";
import {FormModes} from "../models/models";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";

type AddDiscountProps = {
    productId: string
    onClose: () => void
    onComplete: () => void
}
export function AddDiscount({onComplete, onClose, productId}: AddDiscountProps) {
    const account = useSelector(selectAccount)
    const [addDiscountByProductId] = useAddDiscountByProductIdMutation()

    const createDiscount = async (values: DiscountValues) => {
        try {
            if (values.applyToCollection && account?.collection.id && values.rule.conditions && values.rule.conditions.length !== 0) {
                values.rule.conditions[0].products = undefined
                values.rule.conditions[0].product_collections = [account?.collection.id]
            }
            const newValues  = multiplyDiscountAmountsBy100(values)
            if (!newValues.usage_limit) {
                newValues.usage_limit = null
            } else {
                newValues.usage_limit = Number(newValues.usage_limit)
            }
            newValues.applyToCollection = undefined
            await addDiscountByProductId(newValues).unwrap()
            toast.success(`Promo code added`, toastOptions);
            onComplete()
            onClose()
        } catch (e: any) {
            toast.warning(e.data.message, toastOptions)
        }
    }
    if (!account) return <></>
    return <DiscountFormFields mode={FormModes.CREATE} onClose={onClose} onSubmit={createDiscount} initialValues={
        {
            applyToCollection: false,
            code: '',
            regions: [],
            usage_limit: null,
            rule: {
                type: 'percentage',
                allocation: 'item',
                value: 10,
                conditions: [{operator: 'in', products: [productId]}]
            }
        }
    } submitButtonText={"Create Promo Code"}/>
}