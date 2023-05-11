"use client"
import {Participant, ParticipantUser} from "../models/models";
import {PaymentIntent} from "@stripe/stripe-js";
import {useState} from "react";
import {useCreateTipPaymentIntentMutation} from "../store/apiSlice";
import {Elements} from "@stripe/react-stripe-js";
import TipCheckoutForm from "./tip-checkout-form";
import Image from "next/image";
import {loadStripeByRegion} from "../utils/load-stripe";
import {isParticipantUser} from "../guards/isParticipantUser";

type TipProps = {
    participant: Participant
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
const stripePromise = loadStripeByRegion()
const unitCost = 5
export default function Tip({participant}: TipProps) {
    const [clientSecret, setClientSecret] = useState("");
    const [paymentIntentId, setPaymentIntentId] = useState("")
    const [name, setName] = useState("");
    const [note, setNote] = useState("");
    const [unitCount, setUnitCount] = useState(2)
    const [amount, setAmount] = useState(unitCount * unitCost)
    const [showSuccessMessage, setShowSuccessMessage] = useState(false)

    const [createTipPaymentIntent] = useCreateTipPaymentIntentMutation()

    const showSuccess = (paymentIntent: PaymentIntent) => {
        setShowSuccessMessage(true)
    }

    const createPaymentIntent = async () => {
        const paymentIntent = await createTipPaymentIntent({
            slug: participant.slug,
            unitCount,
            name,
            note
        }).unwrap()
        setPaymentIntentId(paymentIntent.id)
        setClientSecret(paymentIntent.client_secret)
    }

    const update = (tipItemCount: number) => {
        for (const t of tipOptions) {
            if (t.count === tipItemCount) t.selected = true
            else t.selected = false
        }
        setUnitCount(tipItemCount)
        setAmount(tipItemCount ? tipItemCount * unitCost : 0)
    }

    const resetClientSecret = () => {
        setPaymentIntentId("")
        setClientSecret("")
    }

    return <>
        <div className="flex gap-4 flex-col">
            <div className="flex gap-2">
                {!showSuccessMessage && <div className={"text-black text-3xl"}>Buy {participant.name} a drink</div>}
                {showSuccessMessage && <div className="alert alert-success shadow-lg">
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span>Thank you for supporting {participant.name}.</span>
                    </div>
                </div>}
            </div>
        <div className="flex bg-gray-50 gap-2 border-gray-200 border border-solid p-4">
                <div className={"avatar placeholder grow"}>
                    <div className="rounded-full h-12">
                    <Image src={"https://i.imgur.com/L1VT15D.png"} alt={"drink"} width={50} height={50}/>
                    </div>
                </div>
            <div className="avatar placeholder grow">
                <div className="rounded-full">
                    <span className="text-xl">X</span>
                </div>
            </div>
            {tipOptions.map(t => <div key={t.count} className="grow avatar placeholder" onClick={() => update(t.count)}>
                    <div className={`${t.selected ? ' ring ring-primary ring-offset-base-100 ring-offset-2' : ''} bg-accent text-neutral-content h-12 rounded-full bg-accent`}>
                        <span className="text-xl">{t.count}</span>
                    </div>
                </div>)}
            <div className="grow avatar placeholder">
                <input type={"number"} min={1} onChange={e => update(parseInt(e.target.value))} value={unitCount} className="input input-bordered w-16 max-w-full h-12" />
            </div>
        </div>
            <div className="flex gap-4">
                <input type="text" onChange={e => setName(e.target.value)} placeholder={"Name or URL of social profile (optional)"} className="input input-bordered grow h-16" />
            </div>
            <div className="flex gap-4">
                <textarea  onChange={e => setNote(e.target.value)}  placeholder={"Say something nice (optional)"} className="textarea-md input input-bordered grow h-32" />
            </div>
            <div className="flex gap-4">
                {isParticipantUser(participant) ? <button onClick={createPaymentIntent} disabled={amount === 0} className="w-full btn btn-primary">Support ${amount}</button> : <div className={"grid-cols-1 w-full"}><button className={"w-full btn btn-disabled"}>Support ${amount}</button>
                <div className={"py-2 text-gray-500 text-center"}>Comic has not setup their account.</div>
                </div>}
            </div>
        </div>
        {clientSecret && <Elements options={ {clientSecret} }  stripe={stripePromise}>
            <TipCheckoutForm participant={participant} showSuccess={showSuccess} clientSecret={clientSecret} paymentIntentId={paymentIntentId} resetClientSecret={resetClientSecret} amount={amount}/>
        </Elements>}
    </>
}