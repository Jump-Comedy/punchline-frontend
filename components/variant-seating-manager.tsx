import {
  useBlockSeatsMutation,
  useLazyGetProductVariantQuery,
  useLazyGetSeatingChartQuery,
  useUnblockSeatsMutation,
  useUpdateSeatPricesMutation,
} from "@store/apiSlice";
import { useGetSeatAllocationsMutation } from "@store/adsSlice";
import { useEffect, useState } from "react";
import {
  OnAdminSeatSelectProps,
  SeatingChartContainer,
} from "@utils/seating-map/seating-chart-container";
import SeatingChartForm from "./seating-chart-form";
import { getVariantDisplayTitle } from "./variant-info";
import { ProductVariant } from "@models/models";
import { TextInput } from "./forms/text-input";
import { Form, Formik } from "formik";
import Image from "next/image";
import {
  accessibleSeatingUrl,
  blockedImageUrl,
  occupiedImageUrl,
  openImageUrl,
  reservedImageUrl,
} from "@utils/seating-map/seat";
import { useLazyGetSeatPricesQuery } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import _ from "lodash";

export type BlockSeatsValues = {
  seatIds: string[];
  variantId: string;
};
export type SeatPricesValues = {
  seatIds: string[];
  variantId: string;
  prices: { currencyCode: string; amount: number }[];
};

export default function VariantSeatingManager({
  variantId,
  onClose,
}: {
  variantId: string;
  onClose: () => void;
}) {
  const [seatingChartContainer, setSeatingChartContainer] =
    useState<SeatingChartContainer | null>();
  const [getVariant] = useLazyGetProductVariantQuery();
  const [getSeatAllocations] = useGetSeatAllocationsMutation();
  const [getSeatPrices] = useLazyGetSeatPricesQuery();
  const [getSeatingChart] = useLazyGetSeatingChartQuery();
  const [blockSeats] = useBlockSeatsMutation();
  const [unblockSeats] = useUnblockSeatsMutation();
  const [updateSeatPrices] = useUpdateSeatPricesMutation();
  const [variant, setVariant] = useState<ProductVariant>();
  const [showPriceDialog, setShowPriceDialog] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<OnAdminSeatSelectProps>({
    openSeats: [],
    blockedSeats: [],
  });
  const [render, setRender] = useState(0);

  const onAdminSeatSelect = async (selectedSeats: OnAdminSeatSelectProps) => {
    setSelectedSeats(selectedSeats);
  };

  const updatePrices = useErrorHandler(
    async (values: SeatPricesValues) => {
      const newValues = structuredClone(values);
      newValues.prices = newValues.prices.map((p) => ({
        ...p,
        amount: p.amount * 100,
      }));
      await updateSeatPrices(newValues).unwrap();
      setSelectedSeats((s) => ({ blockedSeats: [], openSeats: [] }));
      setShowPriceDialog(false);
      setRender((r) => r + 1);
      setSelectionMode(false);
    },
    { successMessage: "Prices updated" },
  );

  const blockSeatsHandler = useErrorHandler(
    async () => {
      await blockSeats({
        seatIds: selectedSeats.openSeats.map((s) => s.id),
        variantId: variant?.id as string,
      }).unwrap();
      setSelectedSeats((s) => ({ blockedSeats: [], openSeats: [] }));
      setRender((r) => r + 1);
      setSelectionMode(false);
    },
    { successMessage: "Seats blocked" },
  );

  const unblockSeatsHandler = useErrorHandler(
    async () => {
      await unblockSeats({
        seatIds: selectedSeats.blockedSeats.map((s) => s.id),
        variantId: variant?.id as string,
      }).unwrap();
      setSelectedSeats((s) => ({ blockedSeats: [], openSeats: [] }));
      setRender((r) => r + 1);
      setSelectionMode(false);
    },
    { successMessage: "Seats unblocked" },
  );

  useEffect(() => {
    const load = async () => {
      const variant = await getVariant(variantId).unwrap();
      setVariant(variant);
      const seatAllocations = await getSeatAllocations({ variantId }).unwrap();
      const seatingChart = await getSeatingChart(
        variant.seatingChart.id,
      ).unwrap();
      const seat_prices = await getSeatPrices(variant.id).unwrap();
      const seatingChartContainer1 = new SeatingChartContainer({
        seatAllocations,
        savedState: seatingChart.content,
        selectable: true,
        draggable: false,
        manageSeats: true,
        onAdminSeatSelect,
        seat_prices,
      });
      setSeatingChartContainer(seatingChartContainer1);
    };
    load();
  }, [
    getSeatPrices,
    getVariant,
    getSeatAllocations,
    getSeatingChart,
    render,
    variantId,
  ]);

  if (!seatingChartContainer || !variant) return <></>;
  return (
    <div>
      <dialog id="my_modal_1" className="modal modal-open">
        <div className="modal-box w-full max-w-fit">
          <div className={"flex justify-between items-center"}>
            <h3 className="text text-2xl font-bold text-center">
              {variant.product.title} | {getVariantDisplayTitle(variant, false)}
            </h3>
            <button onClick={onClose} className={"btn btn-ghost"}>
              Close
            </button>
          </div>

          <div className={"divider"} />

          <div className={"flex flex-col gap-2 items-center"}>
            <div className={"flex gap-x-2 items-center w-full justify-between"}>
              <div className={"flex gap-x-2"}>
                <div className={"flex gap-x-2 items-center"}>
                  <input
                    type={"checkbox"}
                    defaultChecked={false}
                    checked={selectionMode}
                    className={"toggle toggle-success"}
                    onClick={(e) => {
                      if (seatingChartContainer.setRubberbrand) {
                        seatingChartContainer.setRubberbrand(!selectionMode);
                        setSelectionMode(!selectionMode);
                      }
                    }}
                  />
                  <div className={"text-sm"}>Selection Mode</div>
                </div>
                <button
                  onClick={() => {
                    setShowPriceDialog(true);
                  }}
                  disabled={!selectedSeats.openSeats.length}
                  className={"btn btn-primary btn-sm"}
                >
                  Set Prices
                </button>
                <button
                  onClick={blockSeatsHandler}
                  disabled={!selectedSeats.openSeats.length}
                  className={"btn btn-primary btn-sm"}
                >
                  Block
                </button>
                <button
                  onClick={unblockSeatsHandler}
                  disabled={!selectedSeats.blockedSeats.length}
                  className={"btn btn-primary btn-sm"}
                >
                  Unblock
                </button>
              </div>
              <div className={"flex flex-col gap-1"}>
                <div className={"grid grid-cols-2"}>
                  <div>
                    <div className={"flex items-center gap-x-1"}>
                      <Image
                        src={openImageUrl}
                        alt={"Open"}
                        height={15}
                        width={15}
                      />
                      <div className={"text text-xs"}>Open</div>
                    </div>
                    <div className={"flex items-center gap-x-1"}>
                      <Image
                        src={accessibleSeatingUrl}
                        alt={"Accessible Seating"}
                        height={15}
                        width={15}
                      />
                      <div className={"text text-xs"}>
                        Open Accessible Seating
                      </div>
                    </div>
                    <div className={"flex items-center gap-x-1"}>
                      <Image
                        src={occupiedImageUrl}
                        alt={"Taken"}
                        height={15}
                        width={15}
                      />
                      <div className={"text text-xs"}>Taken</div>
                    </div>
                  </div>
                  <div>
                    <div className={"flex items-center gap-x-1"}>
                      <Image
                        src={blockedImageUrl}
                        alt={"Blocked"}
                        height={15}
                        width={15}
                      />
                      <div className={"text text-xs"}>Blocked</div>
                    </div>
                    <div className={"flex items-center gap-x-1"}>
                      <Image
                        src={reservedImageUrl}
                        alt={"Reserved"}
                        height={15}
                        width={15}
                      />
                      <div className={"text text-xs"}>Reserved in a Cart</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <SeatingChartForm seatingChartContainer={seatingChartContainer} />
          </div>
        </div>
      </dialog>

      <dialog
        id="my_modal_2"
        className={`modal ${showPriceDialog ? "modal-open" : ""}`}
      >
        <div className="modal-box w-64 max-w-5xl">
          <Formik
            enableReinitialize={true}
            initialValues={{
              variantId: variant.id,
              seatIds: selectedSeats.openSeats
                .map((s) => s.id)
                .concat(selectedSeats.blockedSeats.map((s) => s.id)),
              prices: variant.prices.map((p) => ({
                currencyCode: p.currency_code,
                amount: 0,
              })),
            }}
            onSubmit={updatePrices}
          >
            {(props) => (
              <Form>
                {_.uniqBy(variant.prices, (p) => p.currency_code).map(
                  (p, i) => (
                    <div key={p.id} className={"grid grid-cols-2"}>
                      <TextInput
                        name={`prices[${i}].amount`}
                        label={`${p.currency_code.toUpperCase()} Price`}
                      />
                    </div>
                  ),
                )}

                <TextInput
                  placeholder={"Optional"}
                  name={`seat_description`}
                  label={`Seat Description`}
                />

                <div className={"modal-action"}>
                  <button
                    className={"btn btn-ghost"}
                    type={"button"}
                    onClick={() => setShowPriceDialog(false)}
                  >
                    Close
                  </button>
                  <button className={"btn btn-primary"}>Save</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </div>
  );
}
