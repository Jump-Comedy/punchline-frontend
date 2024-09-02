import React, { useState } from "react";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Product } from "@models/models";
import { useErrorHandler } from "@hooks/error-handler";
import {
  CreateProductRequest,
  useCreateProductMutation,
} from "@store/apiSlice";
import SelectVenue from "@components/select-venue";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import { SHOWTIME_FORMAT_STORED } from "@utils/date";
import CurrencyField from "@components/forms/currency-field";
import { useRouter } from "next/navigation";

type CreateEventProps = {
  onSuccess?: (product: Product) => void;
  classNames?: string;
};
export default function CreateEvent({
  classNames,
  onSuccess,
}: CreateEventProps) {
  const [submitting, setSubmitting] = useState(false);
  const [showCreateEventModal, setShowCreateEventModal] = useState(false);
  const router = useRouter();
  const [createProduct] = useCreateProductMutation();
  const [date, setDate] = useState<Date>();
  const account = useSelector(selectAccount);
  const handle = useErrorHandler(
    async (values: CreateProductRequest) => {
      setSubmitting(true);
      const product = await createProduct({
        ...values,
        amount: Number(values.amount * 100),
      }).unwrap();
      if (onSuccess) {
        onSuccess(product);
        setSubmitting(false);
      } else {
        router.push(`/admin/events/${product.id}/edit`);
      }
    },
    {
      successMessage: "Event created",
      onErrorHandler: () => {
        setSubmitting(false);
      },
    },
  );
  if (!account) return <div></div>;
  return (
    <>
      {showCreateEventModal && (
        <dialog className="modal modal-open">
          <div className="modal-box h-full overflow-visible">
            <Formik
              initialValues={{
                title: "",
                showtime: "",
                place_id: "",
                is_virtual: false,
                account_id: account.id,
                currency_code: "cad",
                amount: 10,
                inventory_quantity: 50,
              }}
              onSubmit={handle}
            >
              {(props) => (
                <Form className={"flex flex-col mb-2 gap-1"}>
                  <h3 className="font-bold text-lg">Create Event</h3>
                  <p className="py-2">
                    Enter some basic info to create the event. All of this can
                    be changed later.
                  </p>
                  <TextInput name={"title"} label={"Event Title"} />
                  <div className={"mt-1"}>
                    <div className={"label-text mb-1"}>Showtime</div>
                    <DatePicker
                      selected={date}
                      showTimeSelect
                      autoComplete="off"
                      dateFormat={"MMM d, yyyy h:mm a"}
                      name={`showtime`}
                      className={"input input-bordered"}
                      onChange={(date: any) => {
                        setDate(date);
                        props.setFieldValue(
                          "showtime",
                          dayjs(date).format(SHOWTIME_FORMAT_STORED),
                        );
                      }}
                    />
                  </div>
                  <div>
                    <div className={"flex gap-2"}>
                      <div>
                        <CurrencyField name={"currency_code"} />
                      </div>
                      <div className={"w-32"}>
                        <TextInput name={"amount"} label={"Price"} />
                      </div>
                    </div>
                  </div>
                  <div className={"w-32"}>
                    <TextInput
                      name={"inventory_quantity"}
                      label={"Venue Capacity"}
                    />
                  </div>
                  <div>
                    <SelectVenue
                      is_virtual={false}
                      onVirtualChange={(virtual) => {
                        props.setFieldValue("is_virtual", virtual);
                      }}
                      onPlaceIdChange={(place_id) =>
                        props.setFieldValue("place_id", place_id)
                      }
                    />
                  </div>
                  <div>
                    {submitting && (
                      <div className="flex gap-x-2 justify-end">
                        <div className={"flex gap-x-2 items-center"}>
                          <span className="loading loading-ring loading-md"></span>
                          <span className="loading loading-ring loading-md"></span>
                          <span className="loading loading-ring loading-md"></span>
                        </div>
                      </div>
                    )}
                    {!submitting && (
                      <div className="flex gap-x-2 justify-end">
                        {/* if there is a button in form, it will close the modal */}
                        <button
                          type={"button"}
                          className="btn"
                          onClick={() => setShowCreateEventModal(false)}
                        >
                          Cancel
                        </button>
                        <button type={"submit"} className="btn btn-primary">
                          Create
                        </button>
                      </div>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      <button
        onClick={() => setShowCreateEventModal(true)}
        className={classNames}
      >
        Create Event
      </button>
    </>
  );
}
