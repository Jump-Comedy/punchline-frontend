import React, { useState } from "react";
import {
  useGetProductPaymentDestinationsQuery,
  useUpdatePaymentDestinationMutation,
} from "@store/adsSlice";
import PaymentDestinationPicker from "./payment-destination-picker";
import { useErrorHandler } from "@hooks/error-handler";
import PaymentDestinationInfo from "./payment-destination-info";
import useLiveViewUrl from "@hooks/create-liveview-url";

type Props = {
  productId: string;
};

export const PaymentDestinationDisplay: React.FC<Props> = ({ productId }) => {
  const { data: product_payment_destinations, refetch } =
    useGetProductPaymentDestinationsQuery(productId);
  const [openPaymentDestinationPicker, setOpenPaymentDestinationPicker] =
    useState(false);
  const [updatePaymentDestination] = useUpdatePaymentDestinationMutation();

  const { createLiveViewUrl } = useLiveViewUrl();
  const handleChangePaymentDestination = useErrorHandler(
    async (payment_destination_id: string) => {
      await updatePaymentDestination({
        product_id: productId,
        payment_destination_id: payment_destination_id,
      }).unwrap();
      setOpenPaymentDestinationPicker(false);
      refetch();
    },
    { successMessage: "Payment destination updated successfully" },
  );
  if (!product_payment_destinations || !createLiveViewUrl)
    return <div>Loading...</div>;

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          {product_payment_destinations.is_product_payment_destination_at_account_level && (
            <div>
              This event is paid to the default account-level payment
              destination. You can choose to pay this out to a different payment
              destination. Click &ldquo;Change&rdquo; to do that.
            </div>
          )}

          {product_payment_destinations.is_product_payment_destination_at_product_level && (
            <div>
              This event is paid to a payment destination specified at the event
              level.
            </div>
          )}
          {!product_payment_destinations.product_payment_destination && (
            <div>
              You must configure your payment destinations first and then come back here to select one for this event.{" "}
              <a
                className={"link font-bold text-blue-500"}
                href={createLiveViewUrl("/live/payment-destinations")}
              >
                Click here to configure your payment destinations
              </a>{" "}
              
            </div>
          )}
        </div>
        <div>
          {product_payment_destinations && product_payment_destinations.product_payment_destination && (
            <PaymentDestinationInfo
              change_label={"Change"}
              onClick={() => setOpenPaymentDestinationPicker(true)}
              destination={
                product_payment_destinations.product_payment_destination
              }
            />
          )}
        </div>
      </div>

      {openPaymentDestinationPicker && (
        <PaymentDestinationPicker
          payment_destination_id={
            product_payment_destinations.product_payment_destination.id
          }
          onSuccess={async ({
            payment_destination_id,
          }: {
            payment_destination_id: string;
          }) => {
            await handleChangePaymentDestination(payment_destination_id);
          }}
          onCancel={() => {
            setOpenPaymentDestinationPicker(false);
          }}
        />
      )}
    </>
  );
};
