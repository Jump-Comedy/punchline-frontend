import React, {useState} from "react";
import {CardElement, useElements, useStripe} from "@stripe/react-stripe-js";
import {useCancelTipPaymentIntentMutation} from "../store/apiSlice";
import {PaymentIntent, StripeCardElement} from "@stripe/stripe-js";
import {BeatLoader} from "react-spinners";
import {ParticipantUser} from "../models/models";
import Image from "next/image";

type TipCheckoutForm = {
    amount: number
    paymentIntentId: string
    clientSecret: string,
    resetClientSecret: () => void
    showSuccess: (paymentIntent: PaymentIntent) => void
    participant: ParticipantUser
}
export default function TipCheckoutForm({participant, clientSecret, paymentIntentId, amount, resetClientSecret, showSuccess}: TipCheckoutForm) {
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
        setMessage("")
        setIsLoading(true);
        const {error, paymentIntent} = await stripe?.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements?.getElement(CardElement) as StripeCardElement
            }
        })
        resetClientSecret()
        if (!error && paymentIntent?.id) {
            setIsLoading(false)
            setShowModal(false)
            showSuccess(paymentIntent)
        }
        if (error?.type === "card_error" || error?.type === "validation_error") {
            setMessage(error?.message as string);
        } else {
            setMessage("An unexpected error occurred.");
        }

        setIsLoading(false);
    };


    return ( <div className={`modal w-full max-w-full  ${showModal ? 'modal-open' : ''}`} id="my-modal-2">
            <form id="payment-form" onSubmit={handleSubmit}>
                <div className={`modal-box w-full max-w-full`}>
                    <div className="flex items-center gap-4 flex-col">
                        <div className=" bg-white">
                            <div className="bg-white">
                                <Image className={"rounded-xl"} alt={participant.name} height={100} width={100} src={participant.picture}/>
                            </div>
                        </div>
                        <h3 className="font-bold text-lg">You are supporting {participant.name}</h3>
                        <div className={"mb-6 mt-6 max-w-full w-full"}>
                            <CardElement/>
                        </div>
                        {isLoading ? <BeatLoader color="#c41141"/> :
                            <><button disabled={isLoading || !stripe || !elements}  type={"submit"} className="btn btn-primary max-w-full w-full">Pay ${amount}</button>
                            <button onClick={cancel} type={"button"}  disabled={isLoading || !stripe || !elements}  className="btn btn-ghost max-w-full w-full">Cancel</button></>}
                        {message && <div className="alert alert-error shadow-lg">
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>{message}</span>
                            </div>
                        </div>}

                    </div>
                </div>
        </form></div>



    );
}