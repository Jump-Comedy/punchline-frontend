import { useGetPassEligibleEventsForOrderQuery } from "@store/adsSlice";
import { GiftCard, Order } from "@medusajs/medusa";
import React, { useState } from "react";
import { VariantSeating } from "@utils/seating";
import SeatSelectorForCompTickets from "@components/seat-selector-for-comp-tickets";
import Image from "next/image";
import { formatDate, toShowtimeShort } from "@utils/date";
import { useErrorHandler } from "@hooks/error-handler";
import { useMedusa } from "@hooks/medusa";
import { SeatNumberAndId } from "@utils/seating-map/seat";
import { ReserveSeatValues } from "@components/seat-selector";
import {
  useAddGiftCardCodesByOrderIdMutation,
  useReserveSeatsMutation,
} from "@store/apiSlice";
import { addShippingOption } from "@store/cart-slice";
import { Form, Formik, FormikHelpers, useFormikContext } from "formik";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { Product, ProductVariant } from "@models/models";
import toast from "react-hot-toast";
import CustomerBasicInfo from "@components/customer-basic-info";

type ReservableShowValues = {
  variant_id: string;
  pass_ids: string[];
  seat_selection_required: boolean;
  selected_seats: SeatNumberAndId[];
};

function redeemed(pass: GiftCard, variant: ProductVariant): boolean {
  return (
    variant.passes_and_orders.find((pno) => pno.pass.id === pass.id)?.orders
      .length !== 0
  );
}

function redeemedInfo(
  pass: GiftCard,
  variant: ProductVariant,
): { display_id: number; created_at: Date }[] {
  return variant.passes_and_orders
    .filter((pno) => pno.pass.id === pass.id)
    .flatMap((pno) => pno.orders)
    .map((o) => ({
      display_id: o.display_id,
      created_at: o.created_at,
    }));
}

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

  return (
    <>
      <div className="card lg:card-side bg-base-100 shadow-xl">
        <figure>
          {" "}
          <Image
            alt={""}
            src={event.thumbnail as string}
            width={300}
            height={300}
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{event.title}</h2>
          <p>{toShowtimeShort(variant.startsAt)}</p>
          <p>
            {passes.map((p, index) => (
              <div key={p.id}>
                {redeemed(p, variant) ? (
                  <CheckboxInput
                    name={"redeemed"}
                    disabled={true}
                    checked={true}
                    label={
                      <div className={"flex flex-col"}>
                        <div>Pass {index + 1}</div>
                        <div className={"text-xs text-gray-500"}>
                          Used in{" "}
                          {redeemedInfo(p, variant).map((info) => (
                            <span key={info.display_id}>
                              Order ID {info.display_id} on{" "}
                              {formatDate(info.created_at)}
                            </span>
                          ))}
                        </div>
                      </div>
                    }
                  />
                ) : (
                  <CheckboxInput
                    defaultChecked={redeemed(p, variant)}
                    name={"pass_ids"}
                    value={p.code}
                    label={`Pass ${index + 1}`}
                  />
                )}
              </div>
            ))}
          </p>
          <div className="card-actions justify-end">
            <div>
              {!values.seat_selection_required && (
                <button className={"btn btn-primary btn-sm"}>
                  Reserve Tickets
                </button>
              )}
              {values.seat_selection_required && (
                <button
                  type={"button"}
                  className={"btn btn-sm btn-primary"}
                  onClick={() => {
                    if (values.pass_ids.length === 0) {
                      toast.error("Please select a pass to redeem.");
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
          </div>
        </div>
      </div>
      {variantSeating && (
        <SeatSelectorForCompTickets
          variantSeating={variantSeating}
          onSeatsSelected={async (reserveSeatValues: ReserveSeatValues) => {
            setFieldValue(
              "selected_seats",
              reserveSeatValues.seatNumbersAndIds,
            );
            setTimeout(async () => await submitForm(), 500);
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
  const { data: passes_info, refetch } = useGetPassEligibleEventsForOrderQuery(
    order.id,
  );
  const [reserveSeats] = useReserveSeatsMutation();
  const [addGiftCardCodesByOrderId] = useAddGiftCardCodesByOrderIdMutation();
  const { medusa } = useMedusa();

  const createCartAndAddLineItem = async (
    variant_id: string,
    quantity: number,
  ): Promise<string> => {
    if (quantity === 0) {
      throw new Error("Please select a pass to redeem.");
    }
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
    async (values: ReservableShowValues, props: FormikHelpers<any>) => {
      if (values.seat_selection_required) {
        if (values.selected_seats.length !== values.pass_ids.length) {
          toast.error("Incorrect number of seats selected");
          return;
        }
        await handleReserveSeats(
          values.variant_id,
          values.pass_ids,
          values.selected_seats,
        );
        refetch();
        props.resetForm();
      } else {
        await handleReserveTickets(values.variant_id, values.pass_ids);
        refetch();
        props.resetForm();
      }
    },
    { successMessage: "Tickets reserved!", showLoader: true },
  );
  if (!passes_info) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col gap-y-6 max-w-3xl"}>
      <div className={"mb-4"}>
        <div className="p-2 shadow-lg">
          <table className={"table table-xs md:table-md"}>
            <tbody>
              <tr>
                <td colSpan={2}>
                  <div className={"text-xl font-semibold"}>Pass Details</div>
                </td>
              </tr>
              <tr>
                <th>Customer</th>
                <td>
                  <CustomerBasicInfo customer={order.customer} />
                </td>
              </tr>
              <tr>
                <th>Order ID</th>
                <td>{order.display_id}</td>
              </tr>
              <tr>
                <th>Order Date</th>
                <td>{formatDate(order.created_at)}</td>
              </tr>
              <tr>
                <th>Passes in Order</th>
                <td>
                  {" "}
                  <ol className={"list-decimal list-inside"}>
                    {passes_info.passes.map((p, index) => (
                      <li key={p.id} className={"flex flex-col mb-2"}>
                        <div>Pass {index + 1}</div>
                        <div className={"text text-gray-500 text-xs"}>
                          {p.code}
                        </div>
                      </li>
                    ))}
                  </ol>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div>
        Select the show you want to get tickets for and for each pass selected,
        one ticket will be emailed to you for that show.
      </div>
      <div className={"flex flex-col gap-4"}>
        {passes_info.events.map((reservation_eligible_event) => (
          <React.Fragment key={reservation_eligible_event.id}>
            {reservation_eligible_event.variants.map((variant) => (
              <React.Fragment key={variant.id}>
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
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
