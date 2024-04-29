import { useGetAnalyticsElementsForPlacedOrderQuery } from "@store/adsSlice";
import { Order } from "@medusajs/medusa";
import MetaPixelOrderPlacedTracker from "@components/vendors/meta-pixel-order-placed-tracker";
import TradableBitsPixelTracker from "@components/vendors/tradable-bits-pixel-tracker";
import React from "react";
import GoogleTagTracker from "@components/vendors/google-tag-tracker";
import { AnalyticsElementType } from "@utils/reference";

export default function OrderPlacedTracker({ order }: { order: Order }) {
  const { data: elements } = useGetAnalyticsElementsForPlacedOrderQuery(
    order.id,
  );
  console.log("elements ", elements);
  if (!elements) return <div>Loading...</div>;
  return (
    <div>
      {elements.map((e) => (
        <React.Fragment key={e.id}>
          {e.analytics_element_type.identifier ===
            AnalyticsElementType.META_PIXEL && (
            <MetaPixelOrderPlacedTracker order={order} pixelId={e.key} />
          )}
          {e.analytics_element_type.identifier ===
            AnalyticsElementType.TRADABLE_BITS_PIXEL && (
            <TradableBitsPixelTracker
              order={order}
              pixelId={e.key}
            ></TradableBitsPixelTracker>
          )}
          {e.analytics_element_type.identifier ===
            AnalyticsElementType.GOOGLE_TAG && (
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
