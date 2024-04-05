import { useSelector } from "react-redux";
import { selectAccount } from "../../store/account-slice";
import {
  useAddActionToAutomationMutation,
  useGetAutomationQuery,
} from "../../store/apiSlice";
import { Form, Formik } from "formik";
import { useToastErrorHandler } from "../../hooks/toast-error-handler";
import { TextInput } from "../forms/text-input";
import { useRouter } from "next/navigation";
import {
  extractAutomationValues,
  getAutomationPayload,
} from "./send-promo-code-action-details";

export default function SendContestPrizeActionDetails({
  automationId,
}: {
  automationId: string;
}) {
  const account = useSelector(selectAccount);
  const [addActionToAutomation] = useAddActionToAutomationMutation();
  const { data: automation } = useGetAutomationQuery(automationId);

  const router = useRouter();

  const save = useToastErrorHandler(async (values: any) => {
    if (!automation) return;
    await addActionToAutomation(
      getAutomationPayload(automation, automation.action, values),
    ).unwrap();
    router.push("/admin/automations");
  });

  if (!automation || !account) return <div>Loading...</div>;
  return (
    <div>
      <Formik
        initialValues={{
          ...extractAutomationValues(automation, "action"),
        }}
        onSubmit={save}
      >
        <Form className={"flex flex-col gap-y-4 max-w-md"}>
          <TextInput
            name={"winnerDiscountValue"}
            label={"Winner Promo Code Value"}
          />
          <TextInput
            name={"winnerPromoCodeDescription"}
            label={"Winner Promo Code Description"}
          />

          <TextInput
            name={"marketingOptInDiscountPercentage"}
            label={"Marketing Opt In Promo Code Percentage"}
          />
          <TextInput
            name={"marketingOptInPromoCodeDescription"}
            label={"Marketing Opt In Promo Code Description"}
          />
          <div>
            <button className={"btn btn-primary"}>Save</button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
