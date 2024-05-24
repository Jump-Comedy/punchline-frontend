"use client";
import { useEffect, useState } from "react";
import { VariantSeating } from "@utils/seating";
import { ProductVariant } from "@models/models";
import {
  useGetSeatAllocationsMutation,
  useLazyGetProductVariantQuery,
  useLazyGetSeatingChartQuery,
} from "@store/apiSlice";
import SeatingChartForm from "./seating-chart-form";
import { ToastContainer } from "react-toastify";
import { SeatingChartContainer } from "@utils/seating-map/seating-chart-container";
import { getVariantDisplayTitle } from "./variant-info";
import { SeatNumberAndId } from "@utils/seating-map/seat";
import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { ReserveSeatValues } from "./seat-selector";
import SeatsSelectedStatus from "@components/seats-selected-status";

export default function SeatSelectorForCompTickets({
  variantSeating,
  onSeatsSelected,
  onCancel,
}: {
  variantSeating: VariantSeating;
  onSeatsSelected: (v: ReserveSeatValues) => void;
  onCancel: () => void;
}) {
  const [seatingChartContainer, setSeatingChartContainer] =
    useState<SeatingChartContainer | null>();
  const [showSeatSelector, setShowSeatSelector] = useState(false);
  const [variant, setVariant] = useState<ProductVariant>();
  const [seatsSelected, setSeatsSelected] = useState<SeatNumberAndId[]>([]);
  const [getVariant] = useLazyGetProductVariantQuery();
  const [getSeatAllocations] = useGetSeatAllocationsMutation();
  const [getSeatingChart] = useLazyGetSeatingChartQuery();

  useEffect(() => {
    if (variantSeating) setShowSeatSelector(true);
  }, [variantSeating]);
  useEffect(() => {
    const load = async () => {
      const variant = await getVariant(variantSeating.variantId).unwrap();
      setVariant(variant);
      const seatAllocations = await getSeatAllocations({
        variantId: variantSeating.variantId,
      }).unwrap();
      const seatingChart = await getSeatingChart(
        variant.seatingChart.id,
      ).unwrap();
      setSeatingChartContainer(
        new SeatingChartContainer({
          onSeatingChartUpdate,
          seatAllocations,
          seatSelectionsRequired: variantSeating.seatSelectionsRequired,
          savedState: seatingChart.content,
          showSeatingLabels: false,
          draggable: false,
          selectable: false,
          seatPicking: true,
        }),
      );
    };
    load();
  }, [
    showSeatSelector,
    getSeatAllocations,
    getSeatingChart,
    getVariant,
    variantSeating,
  ]);

  const saveSeatSelection = useToastErrorHandler(async () => {
    const params = {
      variantId: variant?.id as string,
      seatNumbersAndIds: seatsSelected,
    };
    onSeatsSelected(params);
    setShowSeatSelector((s) => false);
    setSeatingChartContainer((scc) => null);
  });

  const cancelSeatSelection = async () => {
    setShowSeatSelector(false);
    onCancel();
  };

  function onSeatingChartUpdate(seatsSelected: SeatNumberAndId[]): undefined {
    setSeatsSelected((s) => {
      return structuredClone(seatsSelected);
    });
    return undefined;
  }

  if (!seatingChartContainer) return <></>;
  return (
    <div>
      <ToastContainer />
      <dialog className={`modal ${showSeatSelector ? "modal-open" : ""}`}>
        <div className="modal-box w-full max-w-fit">
          {variant && (
            <>
              <div
                className={
                  "flex flex-col sm:flex-row gap-x-4 gap-y-2 items-center justify-between mb-4"
                }
              >
                <div className={"flex flex-col justify-center"}>
                  <div className={"text text-lg font-bold text-center"}>
                    {variant.product.title}
                  </div>
                  <div className={"text text-sm font-bold"}>
                    {getVariantDisplayTitle(variant, false)}
                  </div>
                </div>
                <div className="font-bold text-lg text-center flex flex-col gap-y-2">
                  <SeatsSelectedStatus
                    seatsSelected={seatsSelected}
                    seatSelectionsRequired={
                      seatingChartContainer.seatSelectionsRequired
                    }
                  />
                  <div className={"text-gray-500 text-xs"}>
                    You have 10 minutes to checkout after selecting seats. For
                    support, contact info@mycomedytickets.com
                  </div>
                </div>

                <div className={"flex gap-x-2"}>
                  <button
                    className={"btn btn-error"}
                    onClick={cancelSeatSelection}
                  >
                    Cancel and Start Over
                  </button>
                  <button
                    className={"btn btn-primary"}
                    onClick={saveSeatSelection}
                    disabled={
                      seatingChartContainer.seatSelectionsRequired !==
                      seatsSelected.length
                    }
                  >
                    Save Seat Selection
                  </button>
                </div>
              </div>
              <div>
                <SeatingChartForm
                  bound={true}
                  seatingChartContainer={seatingChartContainer}
                />
              </div>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
