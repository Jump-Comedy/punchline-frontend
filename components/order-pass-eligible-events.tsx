import { useGetPassEligibleEventsForOrderQuery } from "@store/adsSlice";
import { GiftCard, Order } from "@medusajs/medusa";
import React, { useEffect, useState } from "react";
import { VariantSeating } from "@utils/seating";
import SeatSelectorForCompTickets from "@components/seat-selector-for-comp-tickets";
import Image from "next/image";
import { toShowtimeShort } from "@utils/date";
import { useErrorHandler } from "@hooks/error-handler";
import { useMedusa } from "@hooks/medusa";
import { SeatNumberAndId } from "@utils/seating-map/seat";
import { ReserveSeatValues } from "@components/seat-selector";
import {
  useAddGiftCardCodesByOrderIdMutation,
  useReserveSeatsMutation,
} from "@store/apiSlice";
import { addShippingOption } from "@store/cart-slice";
import { Form, Formik, useFormikContext } from "formik";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { toastOptions } from "@utils/toast-options";
import { toast } from "react-toastify";
import { Product, ProductVariant } from "@models/models";

type ReservableShowValues = {
  variant_id: string;
  pass_ids: string[];
  seat_selection_required: boolean;
  selected_seats: SeatNumberAndId[];
};

const Fields = ({
  event,
  variant,
  passes,
}: {
  event: Product;
  variant: ProductVariant;
  passes: GiftCard[];
}) => {
  const [variantSeating, setVariantSeating] = useState<VariantSeating>();

  const { values, submitForm, setFieldValue } =
    useFormikContext<ReservableShowValues>();

  useEffect(() => {
    if (values.selected_seats.length === 0) return;
    submitForm();
  }, [values]);

  return (
    <>
      <div className="flex w-full place-content-between flex-col md:flex-row items-center gap-4">
        <div>
          <Image
            className="h-16 w-16 rounded-full"
            height={200}
            width={200}
            src={event.thumbnail as string}
            alt={event.title}
          />
        </div>
        <div className={"flex flex-col items-center"}>
          <h1 className="text-xl font-bold text-gray-900">{event.title}</h1>
          <p className="text-sm font-medium text-gray-500">
            <span className="text-gray-900">
              {toShowtimeShort(variant.startsAt)}
            </span>
          </p>
        </div>
      </div>
      <div>
        {passes.map((p) => (
          <div key={p.id}>
            <CheckboxInput
              defaultChecked={
                variant.passes_and_orders.find((pno) => pno.pass.id === p.id)
                  ?.orders.length !== 0
              }
              name={"pass_ids"}
              value={p.code}
              label={p.code}
            />
          </div>
        ))}
      </div>
      <div>
        {!values.seat_selection_required && (
          <button className={"btn btn-primary btn-sm"}>Reserve Tickets</button>
        )}
        {values.seat_selection_required && (
          <button
            type={"button"}
            className={"btn btn-sm btn-primary"}
            onClick={() => {
              if (values.pass_ids.length === 0) {
                toast.warning("Selected passes first.");
                return;
              }
              setVariantSeating({
                seatSelectionsRequired: values.pass_ids.length,
                variantId: variant.id,
                seatSelections: [],
              });
            }}
          >
            Reserve Seats
          </button>
        )}
      </div>
      {variantSeating && (
        <SeatSelectorForCompTickets
          variantSeating={variantSeating}
          onSeatsSelected={async (reserveSeatValues: ReserveSeatValues) => {
            setFieldValue(
              "selected_seats",
              reserveSeatValues.seatNumbersAndIds,
            );
          }}
          onCancel={() => {
            setVariantSeating(undefined);
            setFieldValue("selected_seats", []);
          }}
        />
      )}
    </>
  );
};
export default function OrderPassEligibleEvents({ order }: { order: Order }) {
  const { data: passes_info } = useGetPassEligibleEventsForOrderQuery(order.id);
  const [reserveSeats] = useReserveSeatsMutation();
  const [addGiftCardCodesByOrderId] = useAddGiftCardCodesByOrderIdMutation();
  const { medusa } = useMedusa();

  const createCartAndAddLineItem = async (
    variant_id: string,
    quantity: number,
  ): Promise<string> => {
    const cart_response = await medusa.carts.create({
      region_id: order.region_id,
    });
    const cart_id = cart_response.cart.id;
    await medusa.carts.lineItems.create(cart_id, {
      quantity,
      variant_id,
    });
    await medusa.carts.update(cart_id, {
      customer_id: order.customer_id,
    });
    await addShippingOption(cart_response.cart.id);
    return cart_response.cart.id;
  };
  const handleReserveTickets = async (
    variant_id: string,
    pass_ids: string[],
  ) => {
    const cart_id = await createCartAndAddLineItem(variant_id, pass_ids.length);
    await addGiftCardsAndCompleteCart(cart_id, pass_ids);
  };

  const handleReserveSeats = async (
    variant_id: string,
    pass_ids: string[],
    seatNumbersAndIds: SeatNumberAndId[],
  ) => {
    const cart_id = await createCartAndAddLineItem(
      variant_id,
      seatNumbersAndIds.length,
    );

    await reserveSeats({
      variantId: variant_id,
      cartId: cart_id,
      seatNumbersAndIds,
    }).unwrap();
    await addGiftCardsAndCompleteCart(cart_id, pass_ids);
  };

  const addGiftCardsAndCompleteCart = async (
    cart_id: string,
    gift_card_codes: string[],
  ) => {
    await addGiftCardCodesByOrderId({ gift_card_codes, cart_id }).unwrap();
    await medusa.carts.complete(cart_id);
  };

  const submitHandler = useErrorHandler(
    async (values: ReservableShowValues) => {
      console.log("values ", values);
      if (values.seat_selection_required) {
        if (values.selected_seats.length !== values.pass_ids.length) {
          toast.warning("Incorrect number of seats selected", toastOptions);
          return;
        }
        await handleReserveSeats(
          values.variant_id,
          values.pass_ids,
          values.selected_seats,
        );
      } else {
        await handleReserveTickets(values.variant_id, values.pass_ids);
      }
    },
    { successMessage: "Tickets reserved!" },
  );
  if (!passes_info) return <div>Loading...</div>;
  return (
    <div>
      <div>
        {passes_info.passes.map((p) => (
          <div key={p.id}>{p.code}</div>
        ))}
      </div>
      {passes_info.events.map((reservation_eligible_event) => (
        <div key={reservation_eligible_event.id}>
          {reservation_eligible_event.variants.map((variant) => (
            <div key={variant.id} className={"flex gap-8"}>
              <Formik
                initialValues={{
                  variant_id: variant.id,
                  pass_ids: [],
                  seat_selection_required: !!variant.seatingChart,
                  selected_seats: [],
                }}
                onSubmit={submitHandler}
              >
                <Form>
                  <Fields
                    event={reservation_eligible_event}
                    passes={passes_info.passes}
                    variant={variant}
                  />
                </Form>
              </Formik>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
