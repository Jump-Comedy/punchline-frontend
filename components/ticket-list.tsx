import {
  useEncryptStringQuery,
  useLazyGetProductVariantQuery,
} from "@store/apiSlice";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { ProductVariant } from "@medusajs/medusa";
import { Product, Ticket } from "@models/models";
import GroupTicketsByOrder from "@components/group-tickets-by-order";
import TableWrapper from "@components/tables/table-wrapper";
import CustomerBasicInfo from "@components/customer-basic-info";
import { group } from "group-items";
import TicketListUngrouped from "@components/ticket-list-ungrouped";
import TicketListGrouped from "@components/ticket-list-grouped";
import toast from "react-hot-toast";
import {
  useLazyGetPublicTicketsForVariantQuery,
  useLazyGetTicketsForVariantQuery,
} from "@store/adsSlice";
import EmptyListState from "@components/empty-list-state";
import VariantSelector, {
  SelectedVariantInfo,
} from "@components/variant-selector";
import { useCopyToClipboard } from "usehooks-ts";
import { getVariantDisplayTitle } from "./variant-info";
import TicketSummary from "@components/ticket-summary";
import usePlatformUrl from "@hooks/platform-url";

function getTotalTicketsSold(tickets: [string, Ticket[]][]) {
  return tickets
    .map((t: any) => t[1].length)
    .reduce((partialSum: number, a: number) => partialSum + a, 0);
}

function getSummaryInfo(obj: any) {
  const ordersSet = [...new Set(obj.map((t: any) => t.order.display_id))];
  const numOrders = ordersSet.length;
  const ordersString = ordersSet.join(", ");
  const numTickets = obj.length;
  return {
    numOrders,
    ordersString,
    numTickets,
  };
}

function sortByTicketCustomer(a: Ticket, b: Ticket) {
  const customer_a = a.order.customer;
  const customer_b = b.order.customer;
  if (customer_a.last_name && customer_b.last_name) {
    return customer_a.last_name.localeCompare(customer_b.last_name);
  } else if (customer_a.last_name && !customer_b.last_name) {
    return customer_a.last_name.localeCompare(customer_b.email);
  } else if (!customer_a.last_name && customer_b.last_name) {
    return customer_a.email.localeCompare(customer_b.last_name);
  } else {
    return customer_a.email.localeCompare(customer_b.email);
  }
}
export default function TicketList({
  product,
  encryptedProductId,
  variant_id,
}: {
  variant_id?: string;
  product: Product;
  encryptedProductId?: string;
}) {
  const [getProductVariant] = useLazyGetProductVariantQuery();
  const [variant, setVariant] = useState<ProductVariant>();
  const [getTicketsForVariant] = useLazyGetTicketsForVariantQuery();
  const [getPublicTicketsForVariant] = useLazyGetPublicTicketsForVariantQuery();
  const { data: freshly_encrypted_product_id } = useEncryptStringQuery(
    product.id,
  );
  const [tickets, setTickets] = useState<[string, Ticket[]][]>();
  const [showUngrouped, setShowUngrouped] = useState(false);
  const [sortByName, setSortByName] = useState(false);
  const [copiedText, copy] = useCopyToClipboard();
  const [show_ticket_summary, setShowTicketSummary] = useState(false);
  const { makeUrl } = usePlatformUrl();

  useEffect(() => {
    if (product.variants.length === 1) {
      loadVariant(product.variants[0].id);
    } else if (variant_id) {
      loadVariant(variant_id);
    }
  }, [product]);

  const loadVariant = useCallback(
    async (productVariantId: string) => {
      try {
        const variant = (await getProductVariant(productVariantId))
          .data as ProductVariant;
        setVariant(variant);
        const tickets = encryptedProductId
          ? await getPublicTicketsForVariant({
              variantId: variant.id,
              encryptedProductId,
            }).unwrap()
          : await getTicketsForVariant(variant.id).unwrap();
        setTickets(tickets);
      } catch (e: any) {
        toast.error(e.message);
      }
    },
    [getProductVariant, getTicketsForVariant],
  );

  return (
    <>
      {product.variants.length > 1 && (
        <div className="mb-6">
          <div className="form-control w-full max-w-xs">
            <VariantSelector
              hideProductTitle={true}
              product={product}
              showVariantTitle={false}
              isMulti={false}
              onChange={(
                selected_variant: SelectedVariantInfo | SelectedVariantInfo[],
              ) => {
                loadVariant((selected_variant as SelectedVariantInfo).id);
              }}
            />
          </div>
        </div>
      )}
      {variant && (
        <h2
          className={
            "text-xl bg-gray-500 rounded text-white flex w-full justify-center p-2"
          }
        >
          {getVariantDisplayTitle(variant, false)}
        </h2>
      )}
      {tickets && tickets.length !== 0 ? (
        <div className={"flex flex-col gap-y-4"}>
          <div
            className={
              "flex flex-col gap-4 sm:flex-row sm:gap-y-0 items-center"
            }
          >
            <div>
              <dl>
                <div className="px-4 py-5 bg-white shadow rounded-lg overflow-hidden sm:p-6">
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Tickets Sold
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold text-gray-900">
                    {getTotalTicketsSold(tickets)}
                  </dd>
                </div>
              </dl>
            </div>
            <div className={"flex flex-col gap-4"}>
              <label className={"hover:cursor-pointer"}>
                <input
                  checked={showUngrouped}
                  type="checkbox"
                  className="checkbox"
                  onClick={() => setShowUngrouped(!showUngrouped)}
                />{" "}
                Show Ungrouped
              </label>
              <label className={"hover:cursor-pointer"}>
                <input
                  checked={sortByName}
                  type="checkbox"
                  className="checkbox"
                  onClick={() => setSortByName(!sortByName)}
                />{" "}
                Order by Name
              </label>
            </div>
            <div>
              {variant && (
                <button
                  className={"btn btn-sm btn-primary"}
                  onClick={() => window.print()}
                >
                  Print
                </button>
              )}
            </div>
            {!encryptedProductId && variant && (
              <GroupTicketsByOrder
                variantId={variant.id}
                onSuccess={() => {
                  loadVariant(variant.id);
                }}
              />
            )}
            {makeUrl &&
              !encryptedProductId &&
              freshly_encrypted_product_id &&
              variant && (
                <div>
                  <button
                    type={"button"}
                    className="btn btn-sm btn-primary"
                    onClick={async () => {
                      copy(
                        makeUrl(
                          `/store/product/${encodeURIComponent(freshly_encrypted_product_id.value)}/tickets`,
                        ),
                      );
                      toast.success("Copied URL!");
                    }}
                  >
                    Copy Public Link
                  </button>
                </div>
              )}
            {!encryptedProductId && (
              <button
                type={"button"}
                className={"btn-primary btn-sm btn"}
                onClick={() => setShowTicketSummary(true)}
              >
                Ticket Summary
              </button>
            )}
          </div>

          {sortByName && showUngrouped && (
            <TableWrapper skipPadding={true}>
              <thead className="bg-gray-200">
                <tr>
                  <th className={"text-left p-1 text-xs"}>Ticket</th>
                  <th className={"text-left p-1 text-xs"}>Order</th>
                  <th className={"text-left p-1 text-xs"}>Customer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {tickets
                  .flatMap((t: any) => t[1])
                  .sort(sortByTicketCustomer)
                  .map((t: Ticket, i: number) => (
                    <tr key={i}>
                      <td className={"text-left p-1 text-xs"}>
                        {t.id.slice(-4)}
                      </td>
                      <td className={"text-left p-1 text-xs"}>
                        {t.order.display_id}
                      </td>
                      <td className={"text-left p-1 text-xs"}>
                        <CustomerBasicInfo customer={t.order.customer} />
                        {t.assigned_to && (
                          <div>Assigned to: {t.assigned_to}</div>
                        )}
                        {t.order.notes.length !== 0 && (
                          <div className={"font-bold"}>
                            {t.order.notes.map((n) => n.note).join(" | ")}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </TableWrapper>
          )}

          {sortByName && !showUngrouped && (
            <TableWrapper skipPadding={true}>
              <thead className="bg-gray-200">
                <tr>
                  <th className={"text-left p-1 text-xs"}># Tickets</th>
                  <th className={"text-left p-1 text-xs"}>Order</th>
                  <th className={"text-left p-1 text-xs"}>Customer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {group(
                  tickets.flatMap((t: any) => t[1]).sort(sortByTicketCustomer),
                )
                  .by((t: Ticket) => t.order.id)
                  .asArrays()
                  .map((t: Ticket[], i: number) => (
                    <tr key={i}>
                      <td className={"text-left p-1 text-xs"}>{t.length}</td>
                      <td className={"text-left p-1 text-xs"}>
                        {t[0].order.display_id}
                      </td>
                      <td className={"text-left p-1 text-xs"}>
                        <CustomerBasicInfo customer={t[0].order.customer} />
                        {t[0].assigned_to && (
                          <div>Assigned to: {t[0].assigned_to}</div>
                        )}
                        {t[0].order.notes.length !== 0 && (
                          <div className={"font-bold"}>
                            {t[0].order.notes.map((n) => n.note).join(" | ")}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </TableWrapper>
          )}

          {!sortByName && (
            <TableWrapper skipPadding={true}>
              {showUngrouped ? (
                <thead className="bg-gray-200">
                  <tr>
                    <th className={"text-left p-1 text-xs"}>Ticket</th>
                    <th className={"text-left p-1 text-xs"}>Order</th>
                    <th className={"text-left p-1 text-xs"}>Customer</th>
                    <th className={"text-left p-1 text-xs"}>
                      All-Time Orders/Tickets at Venue
                    </th>
                    <th className={"text-left p-1 text-xs"}>
                      All-Time Orders/Tickets for Account
                    </th>
                  </tr>
                </thead>
              ) : (
                <thead className="bg-gray-200">
                  <tr>
                    <th className={"text-left p-1 text-xs"}># Tickets</th>
                    <th className={"text-left p-1 text-xs"}>Order</th>
                    <th className={"text-left p-1 text-xs"}>Customer</th>
                    <th className={"text-left p-1 text-xs"}>
                      All-Time Orders/Tickets at Venue
                    </th>
                    <th className={"text-left p-1 text-xs"}>
                      All-Time Orders/Tickets for Account
                    </th>
                  </tr>
                </thead>
              )}

              <tbody className="divide-y divide-gray-200 bg-white">
                {tickets.map((t: any) => (
                  <React.Fragment key={t[0]}>
                    {t[0] !== "ungrouped" && (
                      <>
                        {getSummaryInfo(t[1]).numOrders > 1 && (
                          <tr>
                            <td
                              className={"bg-yellow-400 p-1 text-xs"}
                              colSpan={5}
                            >
                              Multi-Order Group:{" "}
                              {getSummaryInfo(t[1]).numTickets} tickets in{" "}
                              {getSummaryInfo(t[1]).numOrders} orders.
                            </td>
                          </tr>
                        )}
                      </>
                    )}

                    {showUngrouped ? (
                      <TicketListUngrouped items={t[1]} />
                    ) : (
                      <TicketListGrouped items={t[1]} />
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </TableWrapper>
          )}
        </div>
      ) : (
        <EmptyListState
          list={tickets}
          message={"No tickets sold for this show"}
        />
      )}
      {show_ticket_summary && (
        <TicketSummary
          product_id={product.id}
          onClose={() => setShowTicketSummary(false)}
        />
      )}
    </>
  );
}
