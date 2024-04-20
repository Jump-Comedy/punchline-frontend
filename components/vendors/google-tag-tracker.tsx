import { Order } from "@medusajs/medusa";
import Script from "next/script";

export default function GoogleTagTracker({
  tag,
  destination,
  order,
}: {
  tag: string;
  destination: string;
  order: Order;
}) {
  const tagCode = `
        gtag('config', '${tag}'); 
        gtag('event', 'conversion', {'send_to': '${destination}', 'value': ${order.subtotal / 100}, 'currency': '${order.currency_code}', 'transaction_id': '${order.id}', 'email': '${order.email}' });
  `;

  return (
    <>
      <Script
        id={`google-tag-order-${order.id}`}
        dangerouslySetInnerHTML={{
          __html: tagCode,
        }}
      />
    </>
  );
}
