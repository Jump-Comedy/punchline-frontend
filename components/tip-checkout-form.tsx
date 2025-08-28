import React, { useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import {
  useCancelTipPaymentIntentMutation,
  useUpdateTipMutation,
} from "../store/apiSlice";
import { PaymentIntent, StripeCardElement } from "@stripe/stripe-js";
import { BeatLoader } from "react-spinners";

type TipCheckoutForm = {
  amount: number;
  paymentIntentId: string;
  clientSecret: string;
  resetClientSecret: () => void;
  showSuccess: (paymentIntent: PaymentIntent) => void;
  tipId: string;
};
export default function TipCheckoutForm({
  tipId,
  clientSecret,
  paymentIntentId,
  amount,
  resetClientSecret,
  showSuccess,
}: TipCheckoutForm) {
  const stripe = useStripe();
  const elements = useElements();
  const [cancelTipPaymentIntent] = useCancelTipPaymentIntentMutation();
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [updateTip] = useUpdateTipMutation();

  const cancel = async () => {
    await cancelTipPaymentIntent({ id: paymentIntentId });
    resetClientSecret();
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }
    setMessage("");
    setIsLoading(true);
    const { error, paymentIntent } = await stripe?.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: elements?.getElement(CardElement) as StripeCardElement,
        },
      },
    );
    if (error) {
      if (error.message) {
        setMessage(error.message);
      } else {
        setMessage("An unexpected error occurred.");
      }
      setIsLoading(false);
      return;
    }

    if (paymentIntent?.id) {
      resetClientSecret();
      setIsLoading(false);
      showSuccess(paymentIntent);
      await updateTip({
        tipId,
        name,
        note,
      }).unwrap();
    }
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <div className={`modal-box w-full max-w-full`}>
        <div className="flex items-center gap-4 flex-col">
          <div className={"flex flex-col gap-y-4"}>
            <div className="flex gap-4">
              <input
                type="text"
                onChange={(e) => setName(e.target.value)}
                placeholder={"Name or URL of social profile (optional)"}
                className="input-md input input-bordered grow h-16"
              />
            </div>
            <div className="flex gap-4">
              <textarea
                onChange={(e) => setNote(e.target.value)}
                placeholder={"Say something nice (optional)"}
                className="textarea-md input input-bordered grow h-32"
              />
            </div>
          </div>
          <div className={"mb-6 mt-6 max-w-full w-full"}>
            <CardElement />
          </div>
          {isLoading ? (
            <BeatLoader color="#c41141" />
          ) : (
            <>
              <button
                disabled={isLoading || !stripe || !elements}
                type={"submit"}
                className="btn btn-primary max-w-full w-full"
              >
                Pay ${amount}
              </button>
              <button
                onClick={cancel}
                type={"button"}
                disabled={isLoading || !stripe || !elements}
                className="btn btn-ghost max-w-full w-full"
              >
                Cancel
              </button>
            </>
          )}
          {message && (
            <div className="alert alert-error shadow-lg">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current flex-shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
