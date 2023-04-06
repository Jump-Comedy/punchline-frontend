import {useLazyGetDiscountQuery, useUpdateDiscountMutation} from "../store/apiSlice";
import {useAppDispatch} from "../store/store";
import * as React from "react";
import {useEffect, useState} from "react";
import {DiscountFormFields, DiscountValues} from "./discount-form-fields";
import {isDiscount} from "../guards/isDiscount";
import {FormModes} from "../models/models";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

type AddDiscountProps = {
    discountId: string
    onClose: () => void
    onComplete: () => void
}
export function EditDiscount({onComplete, onClose, discountId}: AddDiscountProps) {
    const [updateDiscount] = useUpdateDiscountMutation()
    const [getDiscount] = useLazyGetDiscountQuery()
    const dispatch = useAppDispatch()
    const [initialValues, setInitialValues] = useState<DiscountValues>()

    useEffect(() => {
        const load = async () => {
            const discount = (await getDiscount(discountId)).data
            if (isDiscount(discount)) {
                    setInitialValues({
                        code: discount.code,
                        regions: [discount.regions[0].id],
                        rule: {
                            id: discount.rule.id,
                            allocation: discount.rule.allocation,
                            value: discount.rule.value,
                        }
                    })

             //   }
            }
        }
        load()
    }, [getDiscount])

    const updateDiscountHandler = async (values: DiscountValues) => {
        try {
            await updateDiscount({body: values, discountId}).unwrap()
            toast.success(`Promo code updated`, toastOptions);
            onComplete()
            onClose()
        } catch (e: any) {
            toast.warning(`Promo code could not be updated`, toastOptions);
        }
    }
    if (!initialValues) return <>Loading...</>
    return <DiscountFormFields mode={FormModes.UPDATE} onClose={onClose} onSubmit={updateDiscountHandler} initialValues={initialValues as DiscountValues} submitButtonText={"Update Promo Code"}/>
}