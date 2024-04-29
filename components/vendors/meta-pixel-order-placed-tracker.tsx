import { Order } from "@medusajs/medusa";
import Script from "next/script";

export default function MetaPixelOrderPlacedTracker({
  pixelId,
  order,
}: {
  pixelId: string;
  order: Order;
}) {
  const subtotal = order.subtotal / 100;
  const pixelCode = `
      fbq('init', '${pixelId}'); 
      fbq('track', 'PageView'); 
      fbq('track', 'Purchase', {value: ${subtotal.toFixed(2)}, currency: '${order.currency_code.toUpperCase()}'});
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
