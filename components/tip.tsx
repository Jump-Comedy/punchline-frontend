"use client";
import { Participant } from "../models/models";
import { PaymentIntent } from "@stripe/stripe-js";
import { useState } from "react";
import { useCreateTipPaymentIntentMutation } from "../store/apiSlice";
import { Elements } from "@stripe/react-stripe-js";
import TipCheckoutForm from "./tip-checkout-form";
import Image from "next/image";
import { loadStripeByRegion } from "../utils/load-stripe";
import { FaX } from "react-icons/fa6";

type TipProps = {
  participant: Participant;
};

type TipOption = {
  count: number;
  selected: boolean;
};
const tipOptions: TipOption[] = [
  { count: 1, selected: false },
  { count: 2, selected: true },
  { count: 3, selected: false },
];
const stripePromise = loadStripeByRegion();
const unitCost = 5;
export default function Tip({ participant }: TipProps) {
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [unitCount, setUnitCount] = useState(2);
  const [amount, setAmount] = useState(unitCount * unitCost);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [tipId, setTipId] = useState("");

  const [createTipPaymentIntent] = useCreateTipPaymentIntentMutation();

  const showSuccess = (paymentIntent: PaymentIntent) => {
    setShowSuccessMessage(true);
  };

  const createPaymentIntent = async () => {
    const data = await createTipPaymentIntent({
      slug: participant.slug,
      unitCount,
    }).unwrap();
    setPaymentIntentId(data.paymentIntent.id);
    setClientSecret(data.paymentIntent.client_secret);
    setTipId(data.tip.id);
  };

  const update = (tipItemCount: number) => {
    for (const t of tipOptions) {
      if (t.count === tipItemCount) t.selected = true;
      else t.selected = false;
    }
    setUnitCount(tipItemCount);
    setAmount(tipItemCount ? tipItemCount * unitCost : 0);
  };

  const resetClientSecret = () => {
    setPaymentIntentId("");
    setClientSecret("");
  };

  return (
    <>
      {!clientSecret && (
        <div className="flex gap-4 flex-col border-2 border-gray-300 p-2 rounded items-center">
          <div className="flex gap-2 place-content-center">
            {showSuccessMessage && (
              <div className="alert alert-success shadow-lg">
                <div className={"flex gap-x-2"}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white stroke-current flex-shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className={"text-white"}>
                    Thank you for supporting {participant.name}.
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2 w-fit">
            <div className={"avatar placeholder grow"}>
              <div className="rounded-full h-8">
                <Image
                  src={"https://i.imgur.com/L1VT15D.png"}
                  alt={"drink"}
                  width={50}
                  height={50}
                />
              </div>
            </div>
            <div className="avatar placeholder grow">
              <div className="rounded-full">
                <span>
                  <FaX className={"text-sm"} />
                </span>
              </div>
            </div>
            {tipOptions.map((t) => (
              <div
                key={t.count}
                className="grow avatar placeholder"
                onClick={() => update(t.count)}
              >
                <div
                  className={`${t.selected ? " ring ring-black ring-offset-base-100 ring-offset-2" : ""} bg-jump text-neutral-content h-8 rounded-full bg-accent`}
                >
                  <span className="text-xl">{t.count}</span>
                </div>
              </div>
            ))}
            <div className="grow avatar placeholder">
              <input
                type={"number"}
                min={1}
                onChange={(e) => update(parseInt(e.target.value))}
                value={unitCount}
                className="input input-bordered w-16 max-w-full h-8"
              />
            </div>
          </div>
          <div>
            <button
              onClick={createPaymentIntent}
              disabled={amount === 0}
              className="w-full btn btn-sm"
            >
              Support {participant.name} - ${amount}
            </button>
          </div>
        </div>
      )}
      {clientSecret && (
        <Elements options={{ clientSecret }} stripe={stripePromise}>
          <TipCheckoutForm
            tipId={tipId}
            showSuccess={showSuccess}
            clientSecret={clientSecret}
            paymentIntentId={paymentIntentId}
            resetClientSecret={resetClientSecret}
            amount={amount}
          />
        </Elements>
      )}
    </>
  );
}
