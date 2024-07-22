import { useAddVariantMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { Form, Formik } from "formik";
import ShowtimeSelector from "@components/showtime-selector";
import { formatDateStored } from "@utils/date";
import * as React from "react";
import { ProductVariant } from "@models/models";
import { TextInput } from "./forms/text-input";

type AddVariantProps = {
  onSuccess: (variant: ProductVariant) => void;
  onClose: () => void;
  productId: string;
};
export default function AddVariant({
  onSuccess,
  onClose,
  productId,
}: AddVariantProps) {
  const [addVariant] = useAddVariantMutation();

  const handleAddVariant = useErrorHandler(
    async (values: { starts_at: string }) => {
      if (!values.starts_at) {
        throw new Error("Please select a showtime.");
      }
      const variant = await addVariant({
        product_id: productId,
        starts_at: values.starts_at,
      }).unwrap();
      onSuccess(variant);
    },
    { successMessage: "Show created successfully" },
  );

  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box overflow-visible flex flex-col gap-y-4"}>
        <Formik
          initialValues={{
            starts_at: "",
          }}
          onSubmit={handleAddVariant}
        >
          {(props) => (
            <Form>
              <h3 className={"text-xl mb-2"}>Add Show</h3>
              <div className={"label-text mb-1"}>Select Showtime</div>
              <div>
                <ShowtimeSelector
                  onChange={(date: Date) => {
                    props.setFieldValue(
                      "starts_at",
                      formatDateStored(date.toString()),
                    );
                  }}
                />
              </div>
              <TextInput name={"amount"} />
              <div className={"modal-action"}>
                <button
                  className="btn"
                  type={"button"}
                  onClick={() => onClose()}
                >
                  Cancel
                </button>
                <button className="btn btn-primary">Create Show</button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
