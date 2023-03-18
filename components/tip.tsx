import {ParticipantUser} from "../models/models";
import {loadStripe, PaymentIntent} from "@stripe/stripe-js";
import {useState} from "react";
import {useCreateTipPaymentIntentMutation} from "../store/apiSlice";
import {Elements} from "@stripe/react-stripe-js";
import TipCheckoutForm from "./tip-checkout-form";

type TipProps = {
    participantUser: ParticipantUser
}

type TipOption = {
    count: number
    selected: boolean
}
const tipOptions: TipOption[] = [
    {count: 1, selected: false},
    {count: 2, selected: true},
    {count: 3, selected: false}
]
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY as string);
const unitCost = 5
export default function Tip({participantUser}: TipProps) {
    const [clientSecret, setClientSecret] = useState("");
    const [paymentIntentId, setPaymentIntentId] = useState("")
    const [name, setName] = useState("");
    const [note, setNote] = useState("");
    const [tipItemCount, setTipItemCount] = useState(2)
    const [amount, setAmount] = useState(tipItemCount * unitCost)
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
        if (!tipItemCount) return
        for (const t of tipOptions) {
            if (t.count === tipItemCount) t.selected = true
            else t.selected = false
        }
        setTipItemCount(tipItemCount)
        setAmount(tipItemCount * unitCost)
    }

    const resetClientSecret = () => {
        setPaymentIntentId("")
        setClientSecret("")
    }

    return <>
        <div className="flex items-center gap-4 flex-col">
            <div className="flex items-center gap-4">
                {!showSuccessMessage && <div className={"text-black text-3xl"}>Buy {participantUser.name} a beer</div>}
                {showSuccessMessage && <div className="alert alert-success shadow-lg">
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span>Thank you for supporting {participantUser.name}.</span>
                    </div>
                </div>}
            </div>
        <div className="flex items-center bg-gray-50 gap-4 border-gray-200 max-w-full w-full border border-solid p-6">
            <div>
                <div className="avatar placeholder">
                    <div className="rounded-full w-16">
                        <img src="https://i.imgur.com/2GWthJ6.png" />
                    </div>
                </div>
            </div>
                <div className="avatar placeholder">
                    <div className="rounded-full w-12">
                        <span className="text-xl">X</span>
                    </div>
                </div>
            {tipOptions.map(t => <div key={t.count} className="avatar placeholder" onClick={() => update(t.count)}>
                    <div className={`${t.selected ? ' ring ring-primary ring-offset-base-100 ring-offset-2' : ''} bg-accent text-neutral-content rounded-full w-16 bg-accent`}>
                        <span className="text-xl">{t.count}</span>
                    </div>
                </div>)}

            <input type={"number"} onChange={e => update(parseInt(e.target.value))} value={tipItemCount} className="input input-bordered w-20 h-16" />
        </div>
            <div className="flex items-center gap-4 w-full">
                <input type="text" onChange={e => setName(e.target.value)} placeholder={"Name or URL of social profile (optional)"} className="input input-bordered grow h-16" />
            </div>
            <div className="flex items-center gap-4 w-full">
                <textarea  onChange={e => setNote(e.target.value)}  placeholder={"Say something nice (optional)"} className="textarea-md input input-bordered grow h-32" />
            </div>
            <div className="flex items-center gap-4 w-full">
            <button onClick={createPaymentIntent} className="btn btn-primary max-w-full w-full">Support ${amount}</button>
            </div>
        </div>
        {clientSecret && <Elements options={ {clientSecret} }  stripe={stripePromise}>
            <TipCheckoutForm participant={participantUser} showSuccess={showSuccess} clientSecret={clientSecret} paymentIntentId={paymentIntentId} resetClientSecret={resetClientSecret} amount={amount}/>
        </Elements>}
    </>
}