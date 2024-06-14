"use client";
import {
  useGetOrderDetailQuery,
  useLazyGetProductVariantQuery,
  useSwapTicketsMutation,
} from "@store/apiSlice";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import { getVariantShowtimeOnly } from "@components/variant-info";
import React, { useEffect, useState } from "react";
import { LineItem, ProductVariant } from "@medusajs/medusa";
import { PageNameNew } from "@components/page-name-new";
import useProductsToManage from "@hooks/products-to-manage";
import { EventListFilterTypes } from "@models/models";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { ToastContainer } from "react-toastify";
import { FaCircleNotch } from "react-icons/fa";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import SeatSelectorForCompTickets from "@components/seat-selector-for-comp-tickets";
import { SeatNumberAndId } from "@utils/seating-map/seat";
import { ReserveSeatValues } from "@components/seat-selector";
import { VariantSeating } from "@utils/seating";
import { useErrorHandler } from "@hooks/error-handler";

export type SwapValues = {
  variantId: string;
  lineItemId: string;
  seatSelections: SeatNumberAndId[];
};

function getSeatSelectionsRequired(lineItem: LineItem): number {
  return lineItem.fulfilled_quantity || 0 - (lineItem.returned_quantity || 0);
}
export default function Page({ params }: any) {
  const { data: order } = useGetOrderDetailQuery(params.orderId);
  const products = useProductsToManage(EventListFilterTypes.SHOW_UPCOMING, 50);
  const [lineItem, setLineItem] = useState<LineItem>();
  const [variants, setVariants] = useState<ProductVariant[]>();
  const [variant, setVariant] = useState<ProductVariant>();
  const [variantId, setVariantId] = useState<string>();
  const [swapTickets] = useSwapTicketsMutation();
  const [swappingLoader, setSwappingLoader] = useState(false);
  const [seatSelections, setSeatSelections] = useState<SeatNumberAndId[]>([]);
  const [getProductVariant] = useLazyGetProductVariantQuery();
  const [variantSeating, setVariantSeating] = useState<VariantSeating>();
  const [determinedSeatingStatus, setDeterminedSeatingStatus] = useState(false);

  useEffect(() => {
    if (!variantId || !lineItem) return;
    setDeterminedSeatingStatus(false);
    getProductVariant(variantId).then((r) => {
      const variant = r.data;
      if (variant) {
        setVariant(r.data);
        if (variant.seatingChart) {
          setVariantSeating({
            seatSelectionsRequired: getSeatSelectionsRequired(lineItem),
            variantId: variant.id,
            seatSelections: [],
          });
        }
        setDeterminedSeatingStatus(true);
      }
    });
  }, [variantId, lineItem]);

  useEffect(() => {
    if (!order) return;
    setLineItem(order.items[0]);
  }, [order]);

  const createSwap = useErrorHandler(
    async (values: SwapValues) => {
      if (!order) return;
      setSwappingLoader(true);
      await swapTickets({ ...values, seatSelections }).unwrap();
      setSwappingLoader(false);
    },
    {
      successMessage:
        "Successfully swapped tickets. Customer has been emailed.",
      onErrorHandler: () => setSwappingLoader(false),
    },
  );

  if (!order || !lineItem || !products) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/analytics/orders"}
          text={"Manage Orders"}
        />
        <BreadcrumbsLink
          href={`/admin/analytics/orders/${order.id}`}
          text={`Order ${order.display_id} Details`}
        />
        <BreadcrumbsLastItem text={"Swap Tickets"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Swap Tickets for Order ${order.display_id}`} />
      <div className={"flex w-fit"}>
        <Formik
          initialValues={{
            variantId: "",
            lineItemId: lineItem.id,
            seatSelections: [],
          }}
          onSubmit={createSwap}
        >
          {(props) => (
            <Form>
              <div className={"flex flex-col gap-4"}>
                <p>
                  Pick the show to swap in and out. The customer will be emailed
                  new tickets.
                </p>
                <div
                  className={"bg-gray-200 rounded-xl p-4 flex flex-col gap-4"}
                >
                  <SelectInput
                    label={"Event and Showtime to Swap Out"}
                    name={"fromItemId"}
                    options={order.items.map((i) => ({
                      id: i.id,
                      name: `${i.fulfilled_quantity} Tickets - ${i.variant.product.title} - ${getVariantShowtimeOnly(i.variant)}`,
                    }))}
                    onChange={(e: any) => {
                      props.handleChange(e);
                      setLineItem(
                        order.items.find((i) => i.id === e.target.value),
                      );
                    }}
                    optionDisplayField="name"
                    optionValueField="id"
                  />
                </div>
                {lineItem && lineItem.fulfilled_quantity && (
                  <div
                    className={"bg-gray-200 rounded-xl p-4 flex flex-col gap-4"}
                  >
                    <SelectInput
                      label={"Event to Swap In"}
                      defaultDisplayValue={""}
                      defaultDisplay={"Select an Event"}
                      name={`productId`}
                      onChange={(e: any) => {
                        props.handleChange(e);
                        const product = products.find(
                          (p) => p.id === e.target.value,
                        );
                        if (product) {
                          setVariants(product.variants);
                        }
                      }}
                      optionDisplayField="title"
                      optionValueField={"id"}
                      options={products}
                    />

                    {variants && (
                      <SelectInput
                        defaultDisplayValue={""}
                        defaultDisplay={"Select a Show"}
                        label={"Showtime to Swap In"}
                        name={`variantId`}
                        onChange={async (e: any) => {
                          props.handleChange(e);
                          setVariantId(e.target.value);
                        }}
                        optionDisplayField={(v: ProductVariant) =>
                          getVariantShowtimeOnly(v)
                        }
                        optionValueField={"id"}
                        options={variants}
                      />
                    )}
                  </div>
                )}
                <div>
                  {variant && (
                    <>
                      {!swappingLoader && determinedSeatingStatus && (
                        <button type={"submit"} className={"btn btn-primary"}>
                          Swap Tickets
                        </button>
                      )}
                      {swappingLoader && (
                        <FaCircleNotch className={"fa-spin h-8 w-8"} />
                      )}
                    </>
                  )}
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      {variantSeating && (
        <SeatSelectorForCompTickets
          variantSeating={variantSeating}
          onSeatsSelected={(values: ReserveSeatValues) => {
            setSeatSelections(values.seatNumbersAndIds);
          }}
          onCancel={() => {
            setVariant(undefined);
          }}
        />
      )}
      <ToastContainer />
    </>
  );
}
