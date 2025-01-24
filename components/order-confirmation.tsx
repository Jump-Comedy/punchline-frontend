"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  useLazyGetOrderByCartIdQuery,
  usePublicDownloadPdfByOrderIdMutation,
} from "@store/apiSlice";
import { Order } from "@medusajs/medusa";
import { Product } from "@models/models";
import Image from "next/image";
import { useErrorHandler } from "@hooks/error-handler";
import isGiftCardOnlyOrder from "../utils/is-gift-card-only-order";
import { FaCircleNotch } from "react-icons/fa";
import downloadFile from "../utils/download-file";
import { usePostHog } from "posthog-js/react";
import OrderPlacedTracker from "@components/order-placed-tracker";
import { createPurchasePayload, sendGaEvent } from "@utils/google-analytics";
import OrderPassEligibleEvents from "@components/order-pass-eligible-events";
import { useSelector } from "react-redux";
import {
  BRAND_THEME_SETTING_KEYS,
  selectBrandThemeText,
} from "@store/site-slice";

function hasPassesWithReservationOptions(order: Order) {
  return order.items
    .flatMap((i) => i.variant.product)
    .some((p) => p.isPass && p.reservation_option_on_checkout);
}
export default function OrderConfirmation({ cartId }: { cartId: string }) {
  const [getOrderByCartId] = useLazyGetOrderByCartIdQuery();
  const [order, setOrder] = useState<Order | undefined>();
  const [publicDownloadPdfByOrderId] = usePublicDownloadPdfByOrderIdMutation();
  const downloadLinkRef = useRef<any>(null);
  const [generatingTicketsIndicator, setGeneratingTicketsIndicator] =
    useState(true);
  const posthog = usePostHog();

  const downloadTicketsHandler = useErrorHandler(
    async (orderId: string) => {
      const blobUrl = await publicDownloadPdfByOrderId({
        order_id: orderId,
      }).unwrap();
      await downloadFile(blobUrl, `jump-comedy-tickets.pdf`, downloadLinkRef);
    },
    { successMessage: "Tickets Downloaded" },
  );

  useEffect(() => {
    if (cartId && posthog) {
      const load = async () => {
        const orderByCardIdResult = await getOrderByCartId(cartId).unwrap();
        setOrder(orderByCardIdResult);
        posthog.identify(orderByCardIdResult.customer_id, {
          email: orderByCardIdResult.email,
        });
        setTimeout(() => {
          setGeneratingTicketsIndicator(false);
        }, 5000);
      };
      load();
    }
  }, [cartId, getOrderByCartId, posthog]);

  useEffect(() => {
    if (!posthog || !order) return;
    for (const item of order.items) {
      posthog.capture("order_placed", {
        custom: {
          productId: item.variant.product_id,
          productTitle: item.variant.product.title,
          startsAtUtc: item.variant.startsAtUtc,
          startsAt: item.variant.startsAt,
          variantId: item.variant_id,
          accountId: item.variant.product.account.id,
          itemId: item.id,
          quantity: item.quantity,
          cartId: item.cart_id,
          itemTotal: item.total,
          itemSubtotal: item.subtotal,
          customerId: order.customer_id,
          orderId: order.id,
          orderTotal: order.total,
          orderSubtotal: order.subtotal,
          orderDisplayId: order.display_id,
          email: order.email,
        },
      });
    }
    sendGaEvent("purchase", createPurchasePayload(order));
  }, [posthog, order]);

  const order_placed_thank_you_headline = useSelector(
    selectBrandThemeText(
      BRAND_THEME_SETTING_KEYS.order_placed_thank_you_headline,
    ),
  );

  if (order === undefined || !order_placed_thank_you_headline) return <></>;
  return (
    <>
      <a ref={downloadLinkRef}></a>
      <div
        className={
          "grid grid-cols-1 sm:grid-cols-2 gap-8 bg-gray-50 text-black p-4 rounded"
        }
      >
        <div className="max-w-xl">
          <h1 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Thank you!
          </h1>
          <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            {order_placed_thank_you_headline}{" "}
            {order.email.toLowerCase().includes("hotmail")
              ? "Be sure to check your Junk Mail!"
              : ""}
          </p>
          <p className="mt-2 text-base text-gray-500">
            Your tickets will be emailed to you in the next few minutes. You can
            download them below as well.
          </p>

          <dl className="mt-12 text-sm font-medium">
            <dt className="text-gray-900">Order Number</dt>
            <dd className="text-indigo-600 mt-2 text-3xl">
              {order.display_id}
            </dd>
          </dl>
          {!isGiftCardOnlyOrder(order) && (
            <>
              {generatingTicketsIndicator && (
                <div className={"flex gap-x-2 items-center"}>
                  <div>Generating Tickets</div>
                  <FaCircleNotch className={"fa-spin h-8 w-8"} />
                </div>
              )}
              {!generatingTicketsIndicator && (
                <>
                  <div className={"my-4 flex gap-x-4"}>
                    <a
                      href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/orders/${order.id}/download-apple-passes`}
                    >
                      <Image
                        src={"https://i.imgur.com/Ku8sg0u.png"}
                        alt={"Add to Apple Wallet"}
                        width={125}
                        height={39}
                      />
                    </a>
                    <a
                      href={`${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/orders/${order.id}/download-google-passes`}
                    >
                      <Image
                        src={"https://i.imgur.com/Kh2fpwS.png"}
                        alt={"Add to Google Wallet"}
                        width={125}
                        height={39}
                      />
                    </a>
                  </div>
                  <div className={"my-2"}>
                    <button
                      onClick={() => downloadTicketsHandler(order?.id)}
                      className={"btn btn-md btn-primary"}
                    >
                      Download Tickets
                    </button>
                  </div>
                </>
              )}
            </>
          )}

          {order.items
            .filter(
              (i) =>
                !!(i.variant.product as Product).account.orderCompleteMessage,
            )
            .map((item) => (
              <p
                key={`${item.id}-message`}
                className={"mt-4 text-gray-500 text-sm"}
              >
                {(item.variant.product as Product).account.orderCompleteMessage}
              </p>
            ))}
          <p className={"mt-4 text-gray-500 text-sm"}>
            For any support, please contact info@mycomedytickets.com.
          </p>
        </div>

        {hasPassesWithReservationOptions(order) && (
          <div className="mt-10 sm:mt-0 border-t border-gray-200 sm:border-none">
            <OrderPassEligibleEvents order={order} />
          </div>
        )}
      </div>
      <OrderPlacedTracker order={order} />
    </>
  );
}
