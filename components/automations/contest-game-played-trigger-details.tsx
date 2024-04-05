import { useSelector } from "react-redux";
import { selectAccount } from "../../store/account-slice";
import {
  useAddTriggerToAutomationMutation,
  useGetAutomationQuery,
  useGetContestsQuery,
} from "../../store/apiSlice";
import { useRouter } from "next/navigation";
import { ToastContainer } from "react-toastify";
import { Form, Formik } from "formik";
import * as React from "react";
import { useToastErrorHandler } from "../../hooks/toast-error-handler";
import { SelectInput } from "../forms/select-input";
import {
  extractAutomationValues,
  getAutomationPayload,
} from "./send-promo-code-action-details";

export default function ContestGamePlayedTriggerDetails({
  automationId,
}: {
  automationId: string;
}) {
  const account = useSelector(selectAccount);
  const [addTriggerToAutomation] = useAddTriggerToAutomationMutation();
  const router = useRouter();
  const { data: automation } = useGetAutomationQuery(automationId);
  const { data: contests } = useGetContestsQuery();

  const save = useToastErrorHandler(async (values: any) => {
    if (!automation) return;
    await addTriggerToAutomation(
      getAutomationPayload(automation, automation.trigger, values),
    ).unwrap();
    router.push(`/admin/automations/${automationId}/action-details`);
  });

  if (!account || !automation || !contests) return <div>Loading...</div>;
  return (
    <div>
      <ToastContainer />

      <div className={"flex flex-col max-w-md"}>
        <Formik
          initialValues={{
            ...extractAutomationValues(automation, "trigger"),
          }}
          onSubmit={save}
        >
          <Form className={"flex flex-col gap-y-4"}>
            <p className={"mb-4"}>Select the contest this applies to</p>
            <SelectInput
              defaultDisplay={"Select a Contest"}
              label={"Contest"}
              name={"contestId"}
              options={contests}
              optionDisplayField={"name"}
              optionValueField={"id"}
            />
            <button className={"btn btn-primary"}>Continue</button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
