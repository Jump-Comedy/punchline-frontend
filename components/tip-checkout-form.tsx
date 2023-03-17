import React, {useEffect, useRef, useState} from "react";
import {
    PaymentElement,
    useStripe,
    useElements, CardElement
} from "@stripe/react-stripe-js";
import {useCancelTipPaymentIntentMutation} from "../store/apiSlice";
import {PaymentIntent, StripeCardElement} from "@stripe/stripe-js";
import {BeatLoader} from "react-spinners";

type TipCheckoutForm = {
    amount: number
    paymentIntentId: string
    clientSecret: string,
    resetClientSecret: () => void
    showSuccess: (paymentIntent: PaymentIntent) => void
}
export default function TipCheckoutForm({clientSecret, paymentIntentId, amount, resetClientSecret, showSuccess}: TipCheckoutForm) {
    const stripe = useStripe();
    const elements = useElements();
    const [cancelTipPaymentIntent] = useCancelTipPaymentIntentMutation()
    const [showModal, setShowModal] = useState(true)
    const [message, setMessage] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    const cancel = async () => {
        await cancelTipPaymentIntent({id: paymentIntentId})
        resetClientSecret()
        setShowModal(false)

    }

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);
        const {error, paymentIntent} = await stripe?.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements?.getElement(CardElement) as StripeCardElement
            }
        })
        if (!error && paymentIntent?.id) {
            setIsLoading(false)
            setShowModal(false)
            showSuccess(paymentIntent)
        }

        // This point will only be reached if there is an immediate error when
        // confirming the payment. Otherwise, your customer will be redirected to
        // your `return_url`. For some payment methods like iDEAL, your customer will
        // be redirected to an intermediate site first to authorize the payment, then
        // redirected to the `return_url`.
        if (error?.type === "card_error" || error?.type === "validation_error") {
            setMessage(error?.message as string);
        } else {
            setMessage("An unexpected error occurred.");
        }

        setIsLoading(false);
    };


    return ( <div className={`modal w-full max-w-full modal-bottom sm:modal-middle  ${showModal ? 'modal-open' : ''}`} id="my-modal-2">
            <form id="payment-form" onSubmit={handleSubmit}>
                <div className={`modal-box`}>
                    <div className="flex items-center gap-4 flex-col">
                        <div className="avatar placeholder bg-white">
                            <div className="bg-white rounded-full w-16">
                                <img src="https://icons.veryicon.com/png/o/object/hand-painted-icons-of-daily-necessities/beer-53.png" />
                            </div>
                        </div>
                        <h3 className="font-bold text-lg">You're supporting Nick Reynoldson</h3>
                        <div className={"mb-6 mt-6 max-w-full w-full"}>
                            <CardElement/>
                        </div>
                        {isLoading ? <BeatLoader color="#c41141"/> :
                            <><button disabled={isLoading || !stripe || !elements}  type={"submit"} className="btn btn-primary max-w-full w-full">Pay ${amount}</button>
                            <button onClick={cancel} type={"button"}  disabled={isLoading || !stripe || !elements}  className="btn btn-ghost max-w-full w-full">Cancel</button></>}
                        {message && <div id="payment-message">{message}</div>}

                    </div>
                </div>
        </form></div>



    );
}