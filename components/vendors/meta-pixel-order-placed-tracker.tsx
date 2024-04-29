import { Order } from "@medusajs/medusa";
import Script from "next/script";

export default function MetaPixelOrderPlacedTracker({
  pixelId,
  order,
}: {
  pixelId: string;
  order: Order;
}) {
  console.log(
    "pixel id ",
    pixelId,
    order.subtotal,
    order.subtotal / 100,
    order.currency_code,
  );
  const pixelCode = `
      fbq('init', '${pixelId}'); 
      fbq('track', 'PageView'); 
      fbq('track', 'Purchase', {value: ${order.subtotal / 100}, currency: '${order.currency_code.toUpperCase()}'});
  `;

  return (
    <>
      <Script
        id={`meta-pixel-${order.id}`}
        dangerouslySetInnerHTML={{
          __html: pixelCode,
        }}
      />
    </>
  );
}
