import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import React, { useState } from "react";
import { useMedusa } from "@hooks/medusa";
import { useCart } from "@hooks/cart";
import { useCartId } from "@hooks/cart-id";
import { PaymentFormProps } from "@models/models";
import useCheckInventory from "@hooks/inventory-check";
import toast from "react-hot-toast";
import { completeCart } from "@store/cart-slice";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@store/store";
import { useErrorHandler } from "@hooks/error-handler";
import CancelCart from "@components/cancel-cart";
import { extractErrorMessage } from "@jumpcomedy/utils";

export default function PaypalForm({ onSuccessCallback }: PaymentFormProps) {
  const { medusa } = useMedusa();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [processing, setProcessing] = useState(false);
  const cartId = useCartId();
  const cart = useCart();
  const { checkInventory } = useCheckInventory();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const authorizationHandler = useErrorHandler(
    async (authorization: any) => {
      if (!cartId) return;
      if (authorization.status !== "COMPLETED") {
        setErrorMessage(`An error occurred, status: ${authorization.status}`);
        setProcessing(false);
        return;
      }

      medusa.carts.updatePaymentSession(cartId, "paypal", {
        data: {
          data: {
            ...authorization,
          },
        },
      });

      await dispatch(completeCart(cartId));
      localStorage.removeItem("cartId");
      if (onSuccessCallback) {
        onSuccessCallback(cartId);
        setProcessing(false);
      } else {
        router.push(
          `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/live/store/carts/${cartId}/complete`,
        );
        setProcessing(false);
      }
    },
    { showLoader: true },
  );

  const handlePayment = async (data: any, actions: any) => {
    if (!cartId || !cart) throw new Error("No cart found");
    try {
      await checkInventory(cartId);
    } catch (e: any) {
      toast.error(extractErrorMessage(e));
      return;
    }
    actions.order.authorize().then(authorizationHandler);
  };

  if (!cart || !cart.region) return <div>Loading...</div>;
  return (
    <div style={{ marginTop: "10px", marginLeft: "10px" }}>
      {cartId !== undefined && (
        <div className={"flex flex-col gap-y-2"}>
          <PayPalScriptProvider
            options={{
              clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID as string,
              currency: cart.region.currency_code.toUpperCase(),
              intent: "authorize",
            }}
          >
            {errorMessage && (
              <span className="text-rose-500 mt-4">{errorMessage}</span>
            )}
            <PayPalButtons
              style={{ layout: "horizontal" }}
              createOrder={async () => cart.payment_session?.data.id as string}
              onApprove={handlePayment}
              disabled={processing}
            />
          </PayPalScriptProvider>
          <CancelCart />
        </div>
      )}
    </div>
  );
}
