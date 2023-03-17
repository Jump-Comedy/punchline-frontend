import {ParticipantUser} from "../models/models";
import {loadStripe, PaymentIntent} from "@stripe/stripe-js";
import {useState} from "react";
import {useCreateTipPaymentIntentMutation} from "../store/apiSlice";
import {Elements} from "@stripe/react-stripe-js";
import TipCheckoutForm from "./tip-checkout-form";
import {FaCheckCircle} from "react-icons/fa";

type TipProps = {
    participantUser: ParticipantUser
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);
const unitCost = 5
export default function Tip({participantUser}: TipProps) {
    const [clientSecret, setClientSecret] = useState("");
    const [paymentIntentId, setPaymentIntentId] = useState("")
    const [name, setName] = useState("");
    const [note, setNote] = useState("");
    const [tipItemCount, setTipItemCount] = useState(1)
    const [amount, setAmount] = useState(1)
    const [showSuccessMessage, setShowSuccessMessage] = useState(false)

    const [createTipPaymentIntent] = useCreateTipPaymentIntentMutation()

    const showSuccess = (paymentIntent: PaymentIntent) => {
        setShowSuccessMessage(true)
    }

    const createPaymentIntent = async () => {
        const paymentIntent = await createTipPaymentIntent({
            slug: participantUser.slug,
            tipItemCount,
            name,
            note
        }).unwrap()
        setPaymentIntentId(paymentIntent.id)
        setClientSecret(paymentIntent.client_secret)
    }

    const update = (tipItemCount: number) => {
        setTipItemCount(tipItemCount)
        setAmount(tipItemCount * unitCost)
    }

    const resetClientSecret = () => {
        setPaymentIntentId("")
        setClientSecret("")
    }

    return <>
        {showSuccessMessage && <div>
            <div className="flex justify-center">
                <div>
                    <div className={"text-9xl"}><FaCheckCircle className={"text-green-700"}/></div>
                </div>
            </div>
            <div className="flex justify-center">
                <div>
                    <div className={"text-3xl"}>Thank you for supporting {participantUser.name}.</div>
                </div>
            </div>

        </div>}
        {!showSuccessMessage && <div className="flex items-center gap-4 flex-col">
        <div className="flex items-center gap-4">
            <div>
            <div className="avatar placeholder bg-white">
                <div className="bg-white rounded-full w-16">
                    <img src="https://icons.veryicon.com/png/o/object/hand-painted-icons-of-daily-necessities/beer-53.png" />
                </div>
            </div>
            </div>
                <div className="avatar placeholder bg-white">
                    <div className="rounded-full w-12">
                        <span className="text-xl">X</span>
                    </div>
                </div>
            <div className="avatar placeholder" onClick={() => update(1)}>
                <div className="bg-neutral-focus text-neutral-content rounded-full w-16 bg-accent">
                    <span className="text-xl">1</span>
                </div>
            </div>
            <div className="avatar placeholder" onClick={() => update(3)}>
                <div className="bg-neutral-focus text-neutral-content rounded-full w-16 bg-accent">
                    <span className="text-xl">3</span>
                </div>
            </div>
            <div className="avatar placeholder" onClick={() => update(5)}>
                <div className="bg-neutral-focus text-neutral-content rounded-full w-16 bg-accent">
                    <span className="text-xl">5</span>
                </div>
            </div>
            <input type={"number"} onChange={e => update(parseInt(e.target.value))} value={tipItemCount} className="input input-bordered w-28 h-16 max-w-xs" />
        </div>

            <input type="text" onChange={e => setName(e.target.value)} placeholder={"Name or @yourtwitter (optional)"} className="input input-bordered max-w-full w-full h-16" />
            <textarea  onChange={e => setNote(e.target.value)}  placeholder={"Say something nice (optional)"} className="textarea-md input-bordered max-w-full w-full h-32" />
            <button onClick={createPaymentIntent} className="btn btn-primary max-w-full w-full">Support ${amount}</button>
        </div>}
        {!showSuccessMessage && clientSecret && <Elements options={ {clientSecret} }  stripe={stripePromise}>
            <TipCheckoutForm participant={participantUser} showSuccess={showSuccess} clientSecret={clientSecret} paymentIntentId={paymentIntentId} resetClientSecret={resetClientSecret} amount={amount}/>
        </Elements>}
    </>
}