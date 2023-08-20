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
            await addDiscountByProductId(multiplyDiscountAmountsBy100(values)).unwrap()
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
            rule: {
                type: 'percentage',
                allocation: 'item',
                value: 10,
                conditions: [{operator: 'in', products: [productId]}]
            }
        }
    } submitButtonText={"Create Promo Code"}/>
}