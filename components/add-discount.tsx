import {useAddDiscountByProductIdMutation} from "../store/apiSlice";
import * as React from "react";
import {DiscountFormFields, DiscountValues, multiplyDiscountAmountsBy100} from "./discount-form-fields";
import {FormModes} from "../models/models";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

type AddDiscountProps = {
    productId: string
    onClose: () => void
    onComplete: () => void
}
export function AddDiscount({onComplete, onClose, productId}: AddDiscountProps) {
    const [addDiscountByProductId] = useAddDiscountByProductIdMutation()

    const createDiscount = async (values: DiscountValues) => {
        try {
            const newValues  = multiplyDiscountAmountsBy100(values)
            if (!newValues.usage_limit) {
                newValues.usage_limit = null
            } else {
                newValues.usage_limit = Number(newValues.usage_limit)
            }
            await addDiscountByProductId(multiplyDiscountAmountsBy100(newValues)).unwrap()
            toast.success(`Promo code added`, toastOptions);
            onComplete()
            onClose()
        } catch (e: any) {
            toast.warning(e.data.message, toastOptions)
        }
    }
    return <DiscountFormFields mode={FormModes.CREATE} onClose={onClose} onSubmit={createDiscount} initialValues={
        {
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