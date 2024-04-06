"use client";
import {
  useGetProductQuery,
  useLazyGetProductVariantQuery,
  useLazyGetTicketsForVariantQuery,
} from "../../../../../../store/apiSlice";
import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { Ticket } from "../../../../../../models/models";
import { ProductVariant } from "@medusajs/medusa";
import Link from "next/link";
import { SelectInput } from "../../../../../../components/forms/select-input";
import { Formik } from "formik";
import { getVariantDisplayTitle } from "../../../../../../components/variant-info";
import TicketListGrouped from "../../../../../../components/ticket-list-grouped";
import TicketListUngrouped from "../../../../../../components/ticket-list-ungrouped";
import { EventTabs } from "../../../../../../components/event-tabs";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import { PageNameNew } from "../../../../../../components/page-name-new";
import CustomerBasicInfo from "../../../../../../components/customer-basic-info";
import { group } from "group-items";
import { toastOptions } from "../../../../../../utils/toast-options";
import { toast, ToastContainer } from "react-toastify";
import GroupTicketsByOrder from "../../../../../../components/group-tickets-by-order";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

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
  if (a.order.customer.last_name && b.order.customer.last_name) {
    return a.order.customer.last_name.localeCompare(b.order.customer.last_name);
  } else {
    return a.order.email.localeCompare(b.order.email);
  }
}

export default function Page({ params }: any) {
  const [getProductVariant] = useLazyGetProductVariantQuery();
  const [variant, setVariant] = useState<ProductVariant>();
  const [getTicketsForVariant] = useLazyGetTicketsForVariantQuery();
  const [tickets, setTickets] = useState<[string, Ticket[]][]>();
  const [showUngrouped, setShowUngrouped] = useState(false);
  const [sortByName, setSortByName] = useState(false);
  const { data: product } = useGetProductQuery(params.productId);

  const loadVariant = useCallback(
    async (productVariantId: string) => {
      try {
        const variant = (await getProductVariant(productVariantId))
          .data as ProductVariant;
        setVariant(variant);
        const tickets = await getTicketsForVariant(variant.id).unwrap();
        setTickets(tickets);
      } catch (e: any) {
        toast.warning(e.message, toastOptions);
      }
    },
    [getProductVariant, getTicketsForVariant],
  );

  useEffect(() => {
    if (!product) return;
    if (product.variants.length === 1) {
      loadVariant(product.variants[0].id);
    }
  }, [product, loadVariant]);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Tickets for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Event Tickets"}>
        <EventTabs activeId={"tickets"} product={product} />
      </PageNameNew>
      {product.variants.length > 1 && (
        <div className="mb-6">
          <div className="form-control w-full max-w-xs">
            <Formik initialValues={{}} onSubmit={(e) => console.log("s")}>
              <SelectInput
                label="Select a Show"
                name="variantId"
                optionDisplayField={(v: any) =>
                  getVariantDisplayTitle(v, false)
                }
                onChange={(e: any) => loadVariant(e.target.value)}
                optionValueField="id"
                defaultDisplay="Select a Show"
                options={product?.variants}
              />
            </Formik>
          </div>
        </div>
      )}
      {tickets && tickets.length !== 0 && (
        <div className={"flex flex-col gap-y-4"}>
          <div
            className={
              "flex flex-col gap-y-4 sm:flex-row sm:gap-y-0 justify-between items-center max-w-xl"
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
            {variant && (
              <GroupTicketsByOrder
                variantId={variant.id}
                onSuccess={() => {
                  loadVariant(variant.id);
                }}
              />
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
                  </tr>
                </thead>
              ) : (
                <thead className="bg-gray-200">
                  <tr>
                    <th className={"text-left p-1 text-xs"}># Tickets</th>
                    <th className={"text-left p-1 text-xs"}>Order</th>
                    <th className={"text-left p-1 text-xs"}>Customer</th>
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
                              colSpan={3}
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
      )}
    </>
  );
}
