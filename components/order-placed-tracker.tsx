import { useGetAnalyticsElementsForPlacedOrderQuery } from "@store/adsSlice";
import { Order } from "@medusajs/medusa";
import MetaPixelOrderPlacedTracker from "@components/vendors/meta-pixel-order-placed-tracker";
import TradableBitsPixelTracker from "@components/vendors/tradable-bits-pixel-tracker";
import React from "react";
import GoogleTagTracker from "@components/vendors/google-tag-tracker";

export default function OrderPlacedTracker({ order }: { order: Order }) {
  const { data: elements } = useGetAnalyticsElementsForPlacedOrderQuery(
    order.id,
  );
  if (!elements) return <div>Loading...</div>;
  return (
    <div>
      zarar {elements.length}
      {elements.map((e) => (
        <React.Fragment key={e.id}>
          {e.analytics_element_type.name === "Meta Pixel" && (
            <MetaPixelOrderPlacedTracker order={order} pixelId={e.key} />
          )}
          {e.analytics_element_type.name === "Tradable Bits Pixel" && (
            <TradableBitsPixelTracker
              order={order}
              pixelId={e.key}
            ></TradableBitsPixelTracker>
          )}
          {e.analytics_element_type.name === "Google Tag" && (
            <GoogleTagTracker
              order={order}
              tag={e.name}
              destination={e.key}
            ></GoogleTagTracker>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
