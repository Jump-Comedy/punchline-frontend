"use client";
import { useSelector } from "react-redux";
import { selectAccount } from "../../store/account-slice";
import { Message } from "../message";
import { useToastErrorHandler } from "../../hooks/toast-error-handler";
import { ToastContainer } from "react-toastify";
import { useRouter } from "next/navigation";
import { Form, Formik } from "formik";
import {
  useAddTriggerToAutomationMutation,
  useGetAutomationQuery,
} from "../../store/apiSlice";
import {
  extractAutomationValues,
  getAutomationPayload,
} from "./send-promo-code-action-details";

export type AutomationTriggerActionValues = {
  accountId: string;
  automationId: string;
  staticFields?: { name: string; value: string }[];
  dynamicFields?: { name: string; value?: string }[];
};
export default function TradableBitsGamePlayedTriggerDetails({
  automationId,
}: {
  automationId: string;
}) {
  const account = useSelector(selectAccount);
  const [addTriggerToAutomation] = useAddTriggerToAutomationMutation();
  const router = useRouter();
  const { data: automation } = useGetAutomationQuery(automationId);

  const save = useToastErrorHandler(
    async (values: AutomationTriggerActionValues) => {
      if (!account || !automation) return;
      const payload = getAutomationPayload(
        automation,
        automation.trigger,
        values,
      );
      console.log("pay laod is ", payload);
      await addTriggerToAutomation(payload).unwrap();
      router.push(`/admin/automations/${automationId}/action-details`);
    },
  );
  if (!account || !automation) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      {!account.tradableBitsBusinessId && (
        <Message
          message={
            "This account does not have a Tradable Bits Business ID setup."
          }
          type={"warning"}
        />
      )}

      {account.tradableBitsBusinessId && (
        <div>
          <Formik
            initialValues={{
              ...extractAutomationValues(automation, "trigger"),
              tradableBitsBusinessId: account.tradableBitsBusinessId,
            }}
            onSubmit={save}
          >
            <Form className={"flex flex-col gap-y-4"}>
              <p className={"mb-4"}>
                Your Tradable Bits Businesss ID is{" "}
                <span className={"font-bold"}>
                  {account.tradableBitsBusinessId}
                </span>
                . This automation will be used whenever a customer scans a QR
                code for this business ID.
              </p>
              <button className={"btn btn-primary"}>
                Confirm and Continue
              </button>
            </Form>
          </Formik>
        </div>
      )}
    </>
  );
}
