import { DiscountEmailAction, FormModes } from "../models/models";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";

export type DiscountEmailActionValues = DiscountEmailAction & {
  discountId: string;
};

type DiscountEmailActionFormFieldsProps = {
  onSubmit: (a: DiscountEmailActionValues) => void;
  onClose: () => void;
  initialValues: DiscountEmailActionValues;
  submitButtonText: string;
  mode: FormModes;
};
export default function DiscountEmailActionFormFields({
  mode,
  onSubmit,
  initialValues,
  onClose,
  submitButtonText,
}: DiscountEmailActionFormFieldsProps) {
  return (
    <dialog className="modal modal-open">
      <div className="modal-box">
        <Formik initialValues={initialValues} onSubmit={onSubmit}>
          {(props) => (
            <Form>
              <h3 className="font-bold text-lg">
                {mode === FormModes.CREATE ? "Add Email" : "Edit Email"}
              </h3>
              <p className="py-4">
                <TextInput
                  placeholder={
                    "Just for your reference, customer never sees this"
                  }
                  name={"name"}
                  label={"Name"}
                />
                <TextInput name={"subject"} label={"Subject"} />
                <TextInput name={"content"} label={"Content"} textarea={true} />
              </p>
              <div className="modal-action">
                {/* if there is a button in form, it will close the modal */}
                <button
                  className="btn"
                  type={"button"}
                  onClick={() => onClose()}
                >
                  Close
                </button>
                <button className="btn btn-primary" type={"submit"}>
                  {submitButtonText}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </dialog>
  );
}
