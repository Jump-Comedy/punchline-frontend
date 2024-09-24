import React, { useEffect, useState } from "react";
import { useLazyGetProductVariantQuery } from "@store/apiSlice";
import { getSeatSelectionsRequired, VariantSeating } from "@utils/seating";
import { LineItem } from "@medusajs/medusa";
import SeatSelectorForCompTickets from "@components/seat-selector-for-comp-tickets";
import { ReserveSeatValues } from "@components/seat-selector";
import {
  useGetSeatAllocationsByLineItemIdQuery,
  useUpdateSeatSelectionsMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { getVariantDisplayTitle } from "@components/variant-info";
import CardImage from "@components/card-image";
import Image from "next/image";
import ResendTickets from "@components/resend-tickets";

export default function ChangeSeats({
  line_item,
  onSuccess,
}: {
  line_item: LineItem;
  onSuccess: () => void;
}) {
  const { data: seat_allocations } = useGetSeatAllocationsByLineItemIdQuery(
    line_item.id,
  );
  const [getProductVariant] = useLazyGetProductVariantQuery();
  const [updateSeatSelections] = useUpdateSeatSelectionsMutation();
  const [variantSeating, setVariantSeating] = useState<VariantSeating>();
  const [showSeatSelector, setShowSeatSelector] = useState(false);
  const [done, setDone] = useState(false);

  const handleSaveSeatSelection = useErrorHandler(
    async (values: ReserveSeatValues) => {
      const payload = {
        seat_ids: values.seatNumbersAndIds.map((s) => s.seatId),
        seat_numbers: values.seatNumbersAndIds.map((s) => s.seatNumber),
        line_item_id: line_item.id,
      };
      await updateSeatSelections(payload).unwrap();
      onSuccess();
      setDone(true);
    },
    { successMessage: "Updated seats" },
  );

  useEffect(() => {
    if (!line_item.variant_id || !seat_allocations) return;

    getProductVariant(line_item.variant_id).then((r) => {
      const variant = r.data;
      if (variant) {
        if (variant.seatingChart) {
          setVariantSeating({
            seatSelectionsRequired: getSeatSelectionsRequired(line_item),
            variantId: variant.id,
            seatSelections: [],
          });
        }
      }
    });
  }, [line_item, seat_allocations]);

  if (!seat_allocations) return <></>;
  return (
    <>
      <CardImage
        image={
          <Image
            alt={"Logo"}
            src={
              line_item.variant.thumbnail
                ? line_item.variant.thumbnail
                : (line_item.variant.product.thumbnail as string)
            }
            width={0}
            height={0}
            sizes={`100vw`}
            style={{
              maxHeight: "1000px",
              width: `300px`,
              height: "auto",
            }}
          />
        }
        title={line_item.variant.product.title}
        actions={
          <div className={"flex flex-col gap-y-2"}>
            {!variantSeating && <div>Show does not have seating selection</div>}
            {!done && variantSeating && (
              <button
                type={"button"}
                className={"btn btn-primary btn-sm"}
                onClick={() => setShowSeatSelector(true)}
              >
                Select New Seats
              </button>
            )}
            {done && (
              <ResendTickets
                className={"btn btn-accent btn-sm"}
                orderId={line_item.order_id as string}
              />
            )}
          </div>
        }
      >
        <div>{getVariantDisplayTitle(line_item.variant, false)}</div>
        {
          !done && (
            <div>{seat_allocations.map((s) => s.seatNumber).join(", ")}</div>
          ) /* only because we can't force re-render of this component after change */
        }
      </CardImage>

      {variantSeating && showSeatSelector && (
        <SeatSelectorForCompTickets
          seatIdentifiersToShowAsAvailable={seat_allocations.map(
            (s) => s.seatId,
          )}
          variantSeating={variantSeating}
          onSeatsSelected={async (values: ReserveSeatValues) => {
            await handleSaveSeatSelection(values);
          }}
          onCancel={() => {
            setShowSeatSelector(false);
          }}
        />
      )}
    </>
  );
}
