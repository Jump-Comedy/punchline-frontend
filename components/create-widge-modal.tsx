import { Form, Formik } from "formik";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useRouter } from "next/navigation";
import { CreateWidgetRequest, useCreateWidgetMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";
import SubmitCancelActions from "@components/submit-cancel-actions";

type CreateWidgetModalProps = {
  onClose: () => void;
  onSuccess: (widget_id: number) => void;
};
export default function CreateWidgetModal({
  onClose,
  onSuccess,
}: CreateWidgetModalProps) {
  const account = useSelector(selectAccount);
  const [create] = useCreateWidgetMutation();
  const createHandler = useErrorHandler(
    async (values: CreateWidgetRequest) => {
      if (!account) return;
      const widget = await create({
        name: values.name,
        type: "event-list",
        account_id: account.id,
      }).unwrap();
      onSuccess(widget.id);
    },
    {
      successMessage: "Widget created",
    },
  );
  if (!account) return <></>;
  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box"}>
        <Formik
          onSubmit={createHandler}
          initialValues={{
            type: "event-list",
            name: "",
            account_id: account.id,
          }}
        >
          <Form>
            <TextInput name={"name"} label={"Name"} />
            <div className={"modal-action"}>
              <SubmitCancelActions
                onCancel={() => onClose()}
                submitting={false}
              />
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
