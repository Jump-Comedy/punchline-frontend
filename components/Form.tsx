import {
    CardElement,
    PaymentElement,
    PaymentRequestButtonElement,
    useElements,
    useStripe
} from '@stripe/react-stripe-js';
import {completeCart, selectCartState} from "../store/cart-slice";
import {useAppDispatch} from "../store/store";
import {useEffect, useState} from "react";
import {useRouter} from "next/router";
import {useSelector} from "react-redux";
import {StripeCardElement, StripeElements} from "@stripe/stripe-js";
import {addError} from "../store/messages-slice";
import {BeatLoader} from "react-spinners";
import {ToastContainer, toast} from 'react-toastify';
import {useFeatureFlag} from "../hooks/feature-flag";

type FormProps = {
    clientSecret: string;
    total: string | undefined;
    email: string | undefined;
}
export default function Form({clientSecret, total, email}: FormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const dispatch = useAppDispatch();
    const cart = useSelector(selectCartState)
    const router = useRouter()
    const {flagValue: enableThirdPartyPayments} = useFeatureFlag("third_party_payments")
    const [submittingPayment, setSubmittingPayment] = useState(false);

    useEffect(() => {
        elements?.update({appearance: {theme: "flat"}})
    }, [elements])

    const [paymentRequest, setPaymentRequest] = useState<any>(null);


    useEffect(() => {
        console.log("in useEffect...")
        if (!cart) return
        if (paymentRequest) {
            console.log("payment request already exists, updating with ", cart.total)
            paymentRequest.update({
                total: {
                    label: "My Comedy Tickets",
                    amount: Number(cart.total)
                }
            });
            console.log("updated payment request..")
        }
        console.log("creating payment request...", cart.total)
        if (stripe) {
            const pr = stripe.paymentRequest({
                country: (cart.region?.countries[0].iso_2 as string).toUpperCase(),
                currency: cart.region?.currency_code as string,
                total: {
                    label: 'My Comedy Tickets',
                    amount: cart.total as number,
                },
                requestPayerName: true,
                requestPayerEmail: true,
            });

            // Check the availability of the Payment Request API.
            console.log("checking canmakepayment with ", pr)
            pr.canMakePayment().then(result => {
                console.log("result is ", result)
                if (result) {
                    setPaymentRequest(pr);
                }
            });
        }
    }, [stripe, cart, paymentRequest]);

    async function handlePayment(e: any) {
        e.preventDefault()
        if (!email || email.trim() === "") {
            dispatch(addError("Email address is required."))
            return;
        }
        try {
            setSubmittingPayment(true)
            let result
            if (enableThirdPartyPayments) {
                result = await stripe?.confirmPayment({
                    elements: elements as StripeElements, confirmParams: {
                        payment_method_data: {
                            billing_details: {
                                email: email
                            }
                        }
                    }, redirect: 'if_required'
                })
            } else {
                result = await stripe?.confirmCardPayment(clientSecret, {
                    payment_method: {
                        card: elements?.getElement(CardElement) as StripeCardElement,
                        billing_details: {
                            email: email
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
            router.push(`/store/order/complete/${cartId}`)
        } catch (e) {
            toast.error("There was a problem with your payment " + e, {position: "bottom-center",})
        }
        setSubmittingPayment(false)
    }

    if (!elements || enableThirdPartyPayments === undefined) return <></>
    return (
        <>
            <ToastContainer/>
            {paymentRequest && enableThirdPartyPayments && <div><PaymentRequestButtonElement options={{paymentRequest}} /></div>}
            {enableThirdPartyPayments && <PaymentElement id={"paymentElement"}/>}
            {!enableThirdPartyPayments && <CardElement id={"paymentElement"} />}
            <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                {!submittingPayment && <button
                    form={"payment-form"}
                    onClick={handlePayment}
                    className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500"
                >
                    Pay {total}
                </button>}
                {submittingPayment && <BeatLoader color="#c41141"/>}
            </div>
        </>
    );
};