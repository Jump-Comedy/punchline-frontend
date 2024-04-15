import { Order } from "@medusajs/medusa";
import { useEffect, useState } from "react";
import { Product } from "../models/models";
import { createPurchasePayload, sendGaEvent } from "../utils/google-analytics";
import Script from "next/script";

type OrderCompleteTrackerProps = {
  order: Order;
};
function onlyUnique(value: string, index: number, array: string[]): boolean {
  return array.indexOf(value) === index;
}

export function OrderCompleteTracker({ order }: OrderCompleteTrackerProps) {
  const [trackedEnabled, setTrackerEnabled] = useState(false);
  const [title, setTitle] = useState("");
  useEffect(() => {
    setTrackerEnabled(
      order.items.some((i) => {
        const account = (i.variant.product as Product).account;
        return !!account.cmsApiKey;
      }),
    );
    setTitle(
      order.items
        .map((i) => i.variant.product.title)
        .filter(onlyUnique)
        .join(","),
    );
  }, [trackedEnabled, order]);

  useEffect(() => {
    if (order) {
      sendGaEvent("purchase", createPurchasePayload(order));
    }
  }, [order]);
  return trackedEnabled ? (
    <>
      <Script
        id={`order-loader-snippet-${order.id}`}
        strategy={"afterInteractive"}
      >
        {`
             window.tbEvents = []; window.tbEvents.push({eventName:"purchase",eventAmount:'${order.subtotal / 100}',orderKey:'${order.id}'});
            `}
      </Script>
      <Script
        id={`order-loader-script-${order.id}`}
        strategy={"afterInteractive"}
        src={"https://tradablebits.com/pixels/7177683/sdk.js"}
      />
    </>
  ) : (
    <></>
  );
}
