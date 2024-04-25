"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  useLazyGetOrderByCartIdQuery,
  usePublicDownloadPdfByOrderIdMutation,
} from "@store/apiSlice";
import { Order } from "@medusajs/medusa";
import OrderItems from "./order-items";
import OrderTotals from "./order-totals";
import AnalyticsCodeSnippet from "./analytics-code";
import { Product } from "@models/models";
import Image from "next/image";
import { ToastContainer } from "react-toastify";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import isGiftCardOnlyOrder from "../utils/is-gift-card-only-order";
import { FaCircleNotch } from "react-icons/fa";
import downloadFile from "../utils/download-file";
import { usePostHog } from "posthog-js/react";
import OrderPlacedTracker from "@components/order-placed-tracker";
import { createPurchasePayload, sendGaEvent } from "@utils/google-analytics";

export default function OrderConfirmation({ cartId }: { cartId: string }) {
  const [getOrderByCartId] = useLazyGetOrderByCartIdQuery();
  const [order, setOrder] = useState<Order | undefined>();
  const [publicDownloadPdfByOrderId] = usePublicDownloadPdfByOrderIdMutation();
  const downloadLinkRef = useRef<any>(null);
  const [generatingTicketsIndicator, setGeneratingTicketsIndicator] =
    useState(true);
  const posthog = usePostHog();

  const downloadTicketsHandler = useToastErrorHandler(
    async (orderId: string) => {
      const blobUrl = await publicDownloadPdfByOrderId(orderId).unwrap();
      await downloadFile(blobUrl, `jump-comedy-tickets.pdf`, downloadLinkRef);
    },
    "Tickets Downloaded",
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
  if (order === undefined) return <></>;
  return (
    <>
      <a ref={downloadLinkRef}></a>
      <ToastContainer />
      <div className={"grid grid-cols-1 sm:grid-cols-2 gap-8"}>
        <div className="max-w-xl">
          <h1 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Thank you!
          </h1>
          <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            It&apos;s on the way!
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
                  <div className={"my-2"}>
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

        <section
          aria-labelledby="order-heading"
          className="mt-10 sm:mt-0 border-t border-gray-200 sm:border-none"
        >
          <h2 id="order-heading" className="sr-only">
            Your order
          </h2>

          <h3 className="sr-only">Items</h3>
          <OrderItems order={order} />

          <div className="sm:ml-40 sm:pl-6">
            <h3 className="sr-only">Summary</h3>
            <OrderTotals order={order} />
          </div>
        </section>
      </div>
      <OrderPlacedTracker order={order} />
      {order.items.map((item) => (
        <AnalyticsCodeSnippet
          order={order}
          key={item.id}
          entity={(item.variant.product as Product).account}
        />
      ))}
    </>
  );
}
