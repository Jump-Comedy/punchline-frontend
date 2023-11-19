"use client";
import {
    CardElement,
    PaymentElement,
    useElements,
    useStripe
} from '@stripe/react-stripe-js';
import {completeCart, selectCartState} from "../store/cart-slice";
import {useAppDispatch} from "../store/store";
import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {useSelector} from "react-redux";
import {StripeCardElement, StripeElements} from "@stripe/stripe-js";
import {addError, clearMessages} from "../store/messages-slice";
import {BeatLoader} from "react-spinners";
import {ToastContainer, toast} from 'react-toastify';
import {useFeatureFlag} from "../hooks/feature-flag";
import {CartCustomerValues} from "../app/store/cart/page";
import {Cart} from "@medusajs/medusa";
import {useLazyCheckInventoryQuery} from "../store/apiSlice";
import debounce from "debounce";

type FormProps = {
    clientSecret: string;
    total: string | undefined;
    customerValues: CartCustomerValues;
    onSuccessCallback?: (cartId: string) => void
}
export default function Form({clientSecret, total, customerValues, onSuccessCallback}: FormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useAppDispatch();
    const cart = useSelector(selectCartState) as Cart
    const router = useRouter()
    const {flagValue: enableThirdPartyPayments} = useFeatureFlag("third_party_payments")
    const [submittingPayment, setSubmittingPayment] = useState(false);
    const [checkInventory] = useLazyCheckInventoryQuery()

    useEffect(() => {
        elements?.update({appearance: {theme: "flat"}})
    }, [elements])

    async function handlePayment(e: any) {
        await dispatch(clearMessages())
        e.preventDefault()
        try {
            setSubmittingPayment(true)
            // check if inventory for any item is low
            const remainingInventory = cart.items.map(i => i.variant.inventory_quantity);
            const doInventoryCheck = remainingInventory.some(n => n < 10)
            if (doInventoryCheck) {
                try {
                    const result = await checkInventory(cart.id).unwrap()
                    if (!result) {
                        toast.warning("Not enough inventory for some of the items in your cart.")
                        setSubmittingPayment(false)
                        return
                    }
                } catch (e: any) {
                    setSubmittingPayment(false)
                    toast.warning(e.message)
                    return
                }
            }
            let result
            if (enableThirdPartyPayments) {
                result = await stripe?.confirmPayment({
                    elements: elements as StripeElements, confirmParams: {
                        payment_method_data: {
                            billing_details: {
                                email: customerValues.email,
                                name: `${customerValues.firstName} ${customerValues.lastName}`
                            },
                        },
                    }, redirect: 'if_required'
                })
            } else {
                result = await stripe?.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card: elements?.getElement(CardElement) as StripeCardElement,
                        billing_details: {
                            email: customerValues.email,
                            name: `${customerValues.firstName} ${customerValues.lastName}`
                        }
                    }
                })
            }

            if (result?.error) {
                dispatch(addError(result.error.message))
                setSubmittingPayment(false)
                window.scrollTo(0, 0)
                return;
            }
            const cartId = cart.id;
            await dispatch(completeCart())
            if (onSuccessCallback) {
                onSuccessCallback(cartId)
            } else {
                router.push(`/store/order/complete/${cartId}`)
            }
        } catch (e) {
            toast.error("There was a problem with your payment " + e, {position: "bottom-center",})
        }
        setSubmittingPayment(false)
    }

    if (!elements || enableThirdPartyPayments === undefined) return <></>
    return (
        <>
            <ToastContainer/>
            {enableThirdPartyPayments && <PaymentElement id={"paymentElement"}/>}
            {!enableThirdPartyPayments && <CardElement id={"paymentElement"} />}
            <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                {!submittingPayment && <button
                    form={"payment-form"}
                    onClick={debounce(handlePayment, 5000, {immediate: true})}
                    className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                >
                    Pay {total}
                </button>}
                {submittingPayment && <BeatLoader color="#c41141"/>}
            </div>
        </>
    );
};