import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useState } from "react";
import { useMedusa } from "@hooks/medusa";
import { useCart } from "@hooks/cart";
import { useCartId } from "@hooks/cart-id";
import { PaymentFormProps } from "@models/models";

export default function PaypalForm({
  total,
  customerValues,
  onSuccessCallback,
}: PaymentFormProps) {
  const { medusa } = useMedusa();
  const [errorMessage, setErrorMessage] = useState<string>();
  const [processing, setProcessing] = useState(false);
  const cartId = useCartId();
  const cart = useCart();

  const handlePayment = async (data: any, actions: any) => {
    if (!cartId) throw new Error("No cart found");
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

      const { data } = await medusa.carts.complete(cartId);

      if (!data || (data as any).object !== "order") {
        setProcessing(false);
        return;
      }

      // order successful
      alert("success");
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
