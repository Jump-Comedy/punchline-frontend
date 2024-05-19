import { useGetPassEligibleEventsForOrderQuery } from "@store/adsSlice";
import { Order } from "@medusajs/medusa";
import React, { useEffect, useState } from "react";
import { Product } from "@models/models";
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
import { FaCheck } from "react-icons/fa";

type EventStatus = {
  reserved: boolean;
  has_seating: boolean;
};

function createEventStatuses(products: Product[]): Map<string, EventStatus> {
  const m = new Map<string, EventStatus>();
  const variants = products.flatMap((p) => p.variants);
  for (const v of variants) {
    m.set(v.id, { reserved: false, has_seating: !!v.seatingChart });
  }
  return m;
}
export default function OrderPassEligibleEvents({ order }: { order: Order }) {
  const { data: products } = useGetPassEligibleEventsForOrderQuery(order.id);
  const [variantSeating, setVariantSeating] = useState<VariantSeating>();
  const [eventStatus, setEventStatus] = useState<Map<string, EventStatus>>();
  const [reserveSeats] = useReserveSeatsMutation();
  const [addGiftCardCodesByOrderId] = useAddGiftCardCodesByOrderIdMutation();
  const { medusa } = useMedusa();

  const addGiftCardsAndCompleteCart = async (cart_id: string) => {
    await addGiftCardCodesByOrderId({ order_id: order.id, cart_id }).unwrap();
    await medusa.carts.complete(cart_id);
  };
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

  const markVariantAsReserved = (variant_id: string) => {
    setEventStatus((eventStatus) => {
      if (!eventStatus) return;
      const newMap = new Map(eventStatus);
      newMap.set(variant_id, {
        reserved: true,
        has_seating: !!newMap.get(variant_id)?.has_seating,
      });
      return newMap;
    });
  };

  const handleReserveTickets = useErrorHandler(
    async (variant_id: string, quantity) => {
      const cart_id = await createCartAndAddLineItem(variant_id, quantity);
      await addGiftCardsAndCompleteCart(cart_id);
      markVariantAsReserved(variant_id);
    },
    {
      successMessage: "Tickets reserved!",
    },
  );

  const handleReserveSeats = useErrorHandler(
    async (variant_id: string, seatNumbersAndIds: SeatNumberAndId[]) => {
      const cart_id = await createCartAndAddLineItem(
        variant_id,
        seatNumbersAndIds.length,
      );

      await reserveSeats({
        variantId: variant_id,
        cartId: cart_id,
        seatNumbersAndIds,
      }).unwrap();
      await addGiftCardsAndCompleteCart(cart_id);
      markVariantAsReserved(variant_id);
    },
    {
      successMessage: "Seats reserved!",
    },
  );

  useEffect(() => {
    if (!products) return;
    setEventStatus(createEventStatuses(products));
  }, [products]);

  if (!products || !eventStatus) return <div>Loading...</div>;
  return (
    <div>
      {products.map((p) => (
        <div key={p.id}>
          {p.variants.map((v) => (
            <div key={v.id} className={"flex gap-8"}>
              <div className="flex w-full place-content-between flex-col md:flex-row items-center gap-4">
                <div>
                  <Image
                    className="h-16 w-16 rounded-full"
                    height={200}
                    width={200}
                    src={p.thumbnail as string}
                    alt={p.title}
                  />
                </div>
                <div className={"flex flex-col items-center"}>
                  <h1 className="text-xl font-bold text-gray-900">{p.title}</h1>
                  <p className="text-sm font-medium text-gray-500">
                    <span className="text-gray-900">
                      {toShowtimeShort(v.startsAt)}
                    </span>
                  </p>
                </div>
              </div>
              <div>
                {eventStatus.get(v.id)?.reserved && (
                  <div className={"flex gap-x-2 items-center"}>
                    <div>
                      <FaCheck className={"text-green-600"} />
                    </div>
                    <div>Tickets Reserved!</div>
                  </div>
                )}
                {!eventStatus.get(v.id)?.reserved &&
                  !eventStatus.get(v.id)?.has_seating && (
                    <button
                      className={"btn btn-primary btn-sm"}
                      onClick={() => {
                        handleReserveTickets(
                          v.id,
                          order.items
                            .map((i) => i.quantity)
                            .reduce((partialSum, a) => partialSum + a, 0),
                        );
                      }}
                    >
                      Reserve Tickets
                    </button>
                  )}
                {!eventStatus.get(v.id)?.reserved &&
                  eventStatus.get(v.id)?.has_seating && (
                    <button
                      className={"btn btn-sm btn-primary"}
                      onClick={() =>
                        setVariantSeating({
                          seatSelectionsRequired: order.items
                            .map((i) => i.quantity)
                            .reduce((partialSum, a) => partialSum + a, 0),
                          variantId: v.id,
                          seatSelections: [],
                        })
                      }
                    >
                      Reserve Seats
                    </button>
                  )}
              </div>
            </div>
          ))}
        </div>
      ))}

      {variantSeating && (
        <SeatSelectorForCompTickets
          variantSeating={variantSeating}
          onSeatsSelected={async (reserveSeatValues: ReserveSeatValues) => {
            handleReserveSeats(
              reserveSeatValues.variantId,
              reserveSeatValues.seatNumbersAndIds,
            );
          }}
          onCancel={() => {
            setVariantSeating(undefined);
          }}
        />
      )}
    </div>
  );
}
