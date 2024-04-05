import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import {
  useCreateAutomationMutation,
  useGetActionTypesQuery,
  useGetTriggerTypesQuery,
} from "../store/apiSlice";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { SelectInput } from "./forms/select-input";

type CreateAutomationValues = {
  accountId: string;
  name: string;
  triggerTypeId: string;
  actionTypeId: string;
};

type CreateAutomationProps = {
  onClose: () => void;
};
export default function CreateAutomation({ onClose }: CreateAutomationProps) {
  const account = useSelector(selectAccount);
  const [createAutomation] = useCreateAutomationMutation();
  const { data: triggerTypes } = useGetTriggerTypesQuery();
  const { data: actionTypes } = useGetActionTypesQuery();
  const router = useRouter();
  const submit = useToastErrorHandler(
    async (values: CreateAutomationValues) => {
      const seatingChart = await createAutomation(values).unwrap();
      onClose();
      router.push(`/admin/automations/${seatingChart.id}/trigger-details`);
    },
  );

  if (!account || !triggerTypes || !actionTypes) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <dialog className={`modal modal-open`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Create Automation</h3>
          <p className="py-4">Enter a Name</p>
          <Formik
            initialValues={{
              name: "",
              accountId: account.id,
              triggerTypeId: "",
              actionTypeId: "",
            }}
            onSubmit={submit}
          >
            {(props) => (
              <Form className={"flex flex-col gap-y-4"}>
                <TextInput
                  name={"name"}
                  label={"Name"}
                  placeholder={"Name this automation for your reference."}
                />
                <SelectInput
                  options={triggerTypes}
                  key={"my-select"}
                  name={"triggerTypeId"}
                  defaultDisplay={"Select a Trigger Type"}
                  defaultDisplayValue={""}
                  label={"When his happens...."}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
                <SelectInput
                  options={actionTypes}
                  name={"actionTypeId"}
                  defaultDisplay={"Select an Action Type"}
                  defaultDisplayValue={""}
                  label={"Then do this..."}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />

                <div className="modal-action">
                  <button
                    type={"button"}
                    className="btn btn-ghost"
                    onClick={onClose}
                  >
                    Close
                  </button>
                  <button className="btn btn-primary">Submit</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </>
  );
}
