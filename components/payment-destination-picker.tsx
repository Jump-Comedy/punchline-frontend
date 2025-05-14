import usePaymentDestinations from "@hooks/payment-destinations";
import { SelectInput } from "./forms/select-input";
import { Form, Formik } from "formik";
import SubmitCancelActions from "./submit-cancel-actions";
import { PaymentDestination } from "@models/models";
import Link from "next/link";
import useLiveViewUrl from "@hooks/create-liveview-url";

type PaymentDestinationPickerProps = {
  payment_destination_id?: string;
  onSuccess: ({
    payment_destination_id,
  }: {
    payment_destination_id: string;
  }) => Promise<void>;
  onCancel: () => void;
};
export default function PaymentDestinationPicker({
  payment_destination_id,
  onSuccess,
  onCancel,
}: PaymentDestinationPickerProps) {
  const { payment_destinations } = usePaymentDestinations();
  const { createLiveViewUrl } = useLiveViewUrl();

  const onSubmit = async ({
    payment_destination_id,
  }: {
    payment_destination_id: string;
  }) => {
    await onSuccess({ payment_destination_id });
  };

  if (!payment_destinations || !createLiveViewUrl) return <div>Loading...</div>;

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg">Select Payment Destination</h3>
        <p>
          Select from the below payment destinations or{" "}
          <Link
            className={"link"}
            href={createLiveViewUrl("/live/payment-destinations")}
          >
            create a new one
          </Link>
          .
        </p>
        <Formik
          initialValues={{
            payment_destination_id: payment_destination_id || "",
          }}
          onSubmit={onSubmit}
        >
          <Form>
            <SelectInput
              options={payment_destinations}
              name="payment_destination_id"
              label="Payment Destination"
              optionValueField="id"
              optionDisplayField={(pd: PaymentDestination) => {
                return pd.description_info.name;
              }}
            />
            <div className="modal-action">
              <SubmitCancelActions
                submitLabel="Save"
                onCancel={onCancel}
                submitting={false}
              />
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
