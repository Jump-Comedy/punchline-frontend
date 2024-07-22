"use client";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { completeCart, selectCartState } from "@store/cart-slice";
import { useAppDispatch } from "@store/store";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { StripeElements } from "@stripe/stripe-js";
import { addError, clearMessages } from "@store/messages-slice";
import { BeatLoader } from "react-spinners";
import { CartCustomerValues } from "@app/b/[domain]/store/cart/page";
import { Cart } from "@medusajs/medusa";
import { useLazyCheckInventoryQuery } from "@store/apiSlice";
import _ from "lodash";
import toast from "react-hot-toast";

type FormProps = {
  clientSecret: string;
  total: string | undefined;
  customerValues: CartCustomerValues;
  onSuccessCallback?: (cartId: string) => void;
};
export default function Form({
  clientSecret,
  total,
  customerValues,
  onSuccessCallback,
}: FormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useAppDispatch();
  const cart = useSelector(selectCartState) as Cart;
  const router = useRouter();
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [checkInventory] = useLazyCheckInventoryQuery();

  const handlePayment = useCallback(
    async (e: any) => {
      dispatch(clearMessages());
      e.preventDefault();
      try {
        setSubmittingPayment(true);
        // check if inventory for any item is low
        const remainingInventory = cart.items.map(
          (i) => i.variant.inventory_quantity,
        );
        const doInventoryCheck = remainingInventory.some((n) => n < 10);
        if (doInventoryCheck) {
          try {
            const result = await checkInventory(cart.id).unwrap();
            if (!result) {
              toast.error(
                "Not enough inventory for some of the items in your cart.",
              );
              setSubmittingPayment(false);
              return;
            }
          } catch (e: any) {
            setSubmittingPayment(false);
            toast.error(e.message);
            return;
          }
        }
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
        if (onSuccessCallback) {
          onSuccessCallback(cartId);
        } else {
          router.push(`/store/order/complete/${cartId}`);
        }
      } catch (e) {
        toast.error("There was a problem with your payment " + e, {
          position: "bottom-center",
        });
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
          <button
            form={"payment-form"}
            onClick={_.throttle(handlePayment, 3000, { leading: true })}
            className="btn btn-primary w-full"
          >
            Pay {total}
          </button>
        )}
        {submittingPayment && <BeatLoader color="#c41141" />}
      </div>
    </>
  );
}
