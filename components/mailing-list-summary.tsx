import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import React, { useState } from "react";
import {
  useCreateMailingListSummaryMutation,
  useGetSummaryTypesQuery,
  useUpdateMailingListSummaryMutation,
} from "@store/adsSlice";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { MailingListSummary } from "@models/models";
import { useErrorHandler } from "@hooks/error-handler";
import TimePickerField from "@components/time-picker-field";
import dayjs from "dayjs";
import { TextInput } from "@components/forms/text-input";
dayjs.extend(require("dayjs/plugin/customParseFormat"));
dayjs.extend(require("dayjs/plugin/utc"));

type MailingListSummaryProps = {
  onSave: () => void;
  onCancel: () => void;
  summary?: MailingListSummary;
  mailing_list_id: string;
};
export default function MailingListSummaryModal({
  mailing_list_id,
  summary,
  onCancel,
  onSave,
}: MailingListSummaryProps) {
  const { data: summary_types } = useGetSummaryTypesQuery();

  const [createMailingListSummary] = useCreateMailingListSummaryMutation();
  const [updateMailingListSummary] = useUpdateMailingListSummaryMutation();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useErrorHandler(
    async (values: any) => {
      setSubmitting(true);
      if (summary) {
        await updateMailingListSummary(values).unwrap();
      } else {
        await createMailingListSummary(values).unwrap();
      }
      setSubmitting(false);
      onSave();
    },
    { onErrorHandler: () => setSubmitting(false) },
  );

  if (!summary_types) return <></>;
  return (
    <dialog className="modal modal-open">
      <div className="modal-box overflow-y-visible">
        <h3 className="font-bold text-lg">{summary ? "Edit" : "Add"}</h3>
        <Formik
          initialValues={{
            mailing_list_summary_id: summary ? summary.id : undefined,
            mailing_list_id,
            to_email: summary ? summary.to_email : "",
            summary_type_id: summary
              ? summary.summary_type.id
              : summary_types[0].id,

            send_time: summary
              ? // @ts-ignore
                dayjs.utc(summary.send_time, "HH:mm:ss").toDate()
              : null,
          }}
          onSubmit={handleSubmit}
        >
          {(props) => (
            <Form className={"flex flex-col gap-y-4"}>
              <SelectInput
                name={"summary_type_id"}
                options={summary_types}
                optionDisplayField={"name"}
                optionValueField={"id"}
              />
              <TextInput label={"Send To"} name={"to_email"} />
              <TimePickerField
                selected={props.values.send_time}
                name={"send_time"}
                formProps={props}
                label={"Send At"}
              />
              <div className={"modal-actions"}>
                <SubmitCancelActions
                  onCancel={() => onCancel()}
                  submitting={submitting}
                  submitLabel={summary ? "Save" : "Create"}
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </dialog>
  );
}
