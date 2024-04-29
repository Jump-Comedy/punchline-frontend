import { Order } from "@medusajs/medusa";
import Script from "next/script";
import _ from "lodash";

export default function MetaPixelOrderPlacedTracker({
  pixelId,
  order,
}: {
  pixelId: string;
  order: Order;
}) {
  const subtotal = _.round(order.subtotal / 100, 2);
  const pixelCode = `
      fbq('init', '${pixelId}'); 
      fbq('track', 'PageView'); 
      fbq('track', 'Purchase', {value: ${subtotal}, currency: '${order.currency_code.toUpperCase()}'});
  `;
  console.log("PIXEL CODE");
  console.log(pixelCode);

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
