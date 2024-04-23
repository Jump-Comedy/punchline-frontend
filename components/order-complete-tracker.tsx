import { Order } from "@medusajs/medusa";
import { useEffect } from "react";
import { createPurchasePayload, sendGaEvent } from "@utils/google-analytics";

type OrderCompleteTrackerProps = {
  order: Order;
};

export function OrderCompleteTracker({ order }: OrderCompleteTrackerProps) {
  useEffect(() => {
    if (order) {
      sendGaEvent("purchase", createPurchasePayload(order));
    }
  }, [order]);
  return <></>;
}
