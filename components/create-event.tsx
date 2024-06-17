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

type CreateEventProps = {
  onSuccess: (product: Product) => void;
  onCancel: () => void;
};
export default function CreateEvent({ onCancel, onSuccess }: CreateEventProps) {
  const [createProduct] = useCreateProductMutation();
  const [date, setDate] = useState<Date>();
  const account = useSelector(selectAccount);
  const handle = useErrorHandler(
    async (values: CreateProductRequest) => {
      const product = await createProduct(values).unwrap();
      onSuccess(product);
    },
    {
      successMessage: "Event created",
    },
  );
  if (!account) return <div></div>;
  return (
    <dialog className="modal modal-open">
      <div className="modal-box overflow-visible">
        <Formik
          initialValues={{
            title: "",
            showtime: "",
            place_id: "",
            is_virtual: false,
            account_id: account.id,
          }}
          onSubmit={handle}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-4"}>
              <h3 className="font-bold text-lg">Create Event</h3>
              <p className="py-4">Enter some basic info to create the event.</p>
              <TextInput name={"title"} label={"Event Title"} />
              <div>
                <div className={"label-text"}>Show Time</div>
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
              <SelectVenue
                is_virtual={false}
                onVirtualChange={(virtual) => {
                  props.setFieldValue("is_virtual", virtual);
                }}
                onPlaceIdChange={(place_id) =>
                  props.setFieldValue("place_id", place_id)
                }
              />
              <div className="modal-action">
                {/* if there is a button in form, it will close the modal */}
                <button type={"button"} className="btn" onClick={onCancel}>
                  Cancel
                </button>
                <button type={"submit"} className="btn btn-primary">
                  Create
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </dialog>
  );
}
