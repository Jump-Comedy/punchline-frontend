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
  const subtotalWithDecimal = subtotal.toFixed(2);
  const pixelCode = `
      fbq("init", "${pixelId}"); 
      fbq("track", "PageView"); 
      fbq("track", "Purchase", {value: ${subtotalWithDecimal}, currency: "${order.currency_code.toUpperCase()}"});
  `;
  console.log(pixelCode);
  return (
    <>
      <Script
        strategy={"afterInteractive"}
        id={`meta-pixel-${order.id}`}
        dangerouslySetInnerHTML={{
          __html: pixelCode,
        }}
      />
    </>
  );
}
