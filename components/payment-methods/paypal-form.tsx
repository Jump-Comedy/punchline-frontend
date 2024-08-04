import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useState } from "react";
import { useMedusa } from "@hooks/medusa";
import { useCart } from "@hooks/cart";
import { useCartId } from "@hooks/cart-id";
import { PaymentFormProps } from "@models/models";
import useCheckInventory from "@hooks/inventory-check";
import { Cart } from "@medusajs/medusa";
import toast from "react-hot-toast";
import { completeCart } from "@store/cart-slice";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@store/store";

export default function PaypalForm({ onSuccessCallback }: PaymentFormProps) {
  const { medusa } = useMedusa();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [processing, setProcessing] = useState(false);
  const cartId = useCartId();
  const cart = useCart();
  const { checkInventory } = useCheckInventory();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handlePayment = async (data: any, actions: any) => {
    if (!cartId || !cart) throw new Error("No cart found");
    try {
      await checkInventory(cart as Cart);
    } catch (e: any) {
      toast.error(e.message);
      return;
    }
    actions.order.authorize().then(async (authorization: any) => {
      if (authorization.status !== "COMPLETED") {
        setErrorMessage(`An error occurred, status: ${authorization.status}`);
        setProcessing(false);
        return;
      }

      const response = await medusa.carts.setPaymentSession(cartId, {
        provider_id: "paypal",
      });

      if (!response.cart) {
        setProcessing(false);
        return;
      }

      await medusa.carts.updatePaymentSession(cartId, "paypal", {
        data: {
          data: {
            ...authorization,
          },
        },
      });

      await dispatch(completeCart(cartId));
      if (onSuccessCallback) {
        onSuccessCallback(cartId);
        setProcessing(false);
      } else {
        router.push(`/store/order/complete/${cartId}`);
        setProcessing(false);
      }
    });
  };

  if (!cart || !cart.region) return <div>Loading...</div>;
  return (
    <div style={{ marginTop: "10px", marginLeft: "10px" }}>
      {cartId !== undefined && (
        <PayPalScriptProvider
          options={{
            clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID as string,
            currency: cart.region.currency_code.toUpperCase(),
            intent: "authorize",
            debug: true,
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
      )}
    </div>
  );
}
