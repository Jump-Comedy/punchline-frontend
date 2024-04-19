import { Order } from "@medusajs/medusa";
import Script from "next/script";

export default function TradableBitsPixelTracker({
  pixelId,
  order,
}: {
  pixelId: string;
  order: Order;
}) {
  return (
    <>
      <Script
        id={`order-loader-snippet-${order.id}`}
        strategy={"afterInteractive"}
      >
        {`
         window.tbEvents = []; 
         window.tbEvents.push({eventName:"purchase",eventAmount:'${order.subtotal / 100}',orderKey:'${order.id}'});
            `}
      </Script>
      <Script
        id={`order-loader-script-${order.id}`}
        strategy={"afterInteractive"}
        src={`https://tradablebits.com/pixels/${pixelId}/sdk.js`}
      />
    </>
  );
}
