"use client";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { completeCart, selectCartState } from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { StripeElements } from "@stripe/stripe-js";
import { addError, clearMessages } from "@store/messages-slice";
import { BeatLoader } from "react-spinners";
import { Cart } from "@medusajs/medusa";
import _ from "lodash";
import toast from "react-hot-toast";
import { PaymentFormProps } from "@models/models";
import useCheckInventory from "@hooks/inventory-check";
import CancelCart from "@components/cancel-cart";
import { extractErrorMessage } from "@jumpcomedy/utils";

export default function StripeForm({
  total,
  customerValues,
  onSuccessCallback,
}: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useAppDispatch();
  const cart = useSelector(selectCartState) as Cart;
  const router = useRouter();
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const { checkInventory } = useCheckInventory();

  const handlePayment = useCallback(
    async (e: any) => {
      dispatch(clearMessages());
      e.preventDefault();
      try {
        setSubmittingPayment(true);
        await checkInventory(cart.id);

        const result = await stripe?.confirmPayment({
          elements: elements as StripeElements,
          confirmParams: {
            payment_method_data: {
              billing_details: {
                email: customerValues.email,
                name: `${customerValues.firstName} ${customerValues.lastName}`,
              },
            },
          },
          redirect: "if_required",
        });

        if (result?.error) {
          dispatch(addError(result.error.message));
          setSubmittingPayment(false);
          window.scrollTo(0, 0);
          return;
        }
        const cartId = cart.id;
        await dispatch(completeCart(cartId));
        localStorage.removeItem("cartId");
        if (onSuccessCallback) {
          onSuccessCallback(cartId);
        } else {
          router.push(
            `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/store/carts/${cartId}/complete`,
          );
        }
      } catch (e: any) {
        toast.error(extractErrorMessage(e));
      }
      setSubmittingPayment(false);
    },
    [
      stripe,
      dispatch,
      cart,
      checkInventory,
      customerValues,
      elements,
      onSuccessCallback,
      router,
    ],
  );

  if (!elements) return <></>;
  return (
    <>
      <p className={"text-xs"}>
        Payments are securely processed by{" "}
        <a target={"_blank"} className={"link"} href={"https://stripe.com/"}>
          Stripe
        </a>
        , the worldwide leader in payments processing.
      </p>
      <PaymentElement id={"paymentElement"} />
      <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
        {!submittingPayment && (
          <div className={"flex flex-col gap-y-2"}>
            <button
              form={"payment-form"}
              onClick={_.throttle(handlePayment, 3000, { leading: true })}
              className="btn btn-primary w-full"
            >
              Pay {total}
            </button>
            <CancelCart />
          </div>
        )}
        {submittingPayment && <BeatLoader color="#c41141" />}
      </div>
    </>
  );
}
