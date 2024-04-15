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
import { HtmlExport } from "react-email-editor";
import HtmlBuilder from "@components/html-builder";
import { useCallback, useState } from "react";

export default function SendContestPrizeActionDetails({
  automationId,
}: {
  automationId: string;
}) {
  const account = useSelector(selectAccount);
  const [addActionToAutomation] = useAddActionToAutomationMutation();
  const { data: automation } = useGetAutomationQuery(automationId);
  const [editor, setEditor] = useState();

  const router = useRouter();

  const save = useToastErrorHandler(async (values: any) => {
    if (!automation) return;
    // @ts-ignore
    editor.exportHtml(async (data: HtmlExport) => {
      const { design, html } = data;
      values.emailBody = html;
      values.emailEditorContent = JSON.stringify(design);
      const payload = getAutomationPayload(
        automation,
        automation.action,
        values,
      );
      await addActionToAutomation(payload).unwrap();
      router.push("/admin/automations");
    });
  });

  const onReady = useCallback(
    (editor: any) => {
      if (!automation) return;
      setEditor(editor);
      if (automation.action?.type.identifier === "send-contest-prize-email") {
        const json = automation.action.values.find(
          (v) => v.fieldName === "emailEditorContent",
        );
        if (json) {
          if (json.fieldValue) {
            editor.loadDesign(JSON.parse(json.fieldValue));
          }
        }
      }
    },
    [automation],
  );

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
          <TextInput name={"emailSubject"} label={"Email Subject"} />
          <TextInput
            name={"emailFromName"}
            label={"From Name in Email Inbox"}
          />
          <TextInput name={"emailReplyTo"} label={"Reply To Email"} />

          <p>
            Somewhere in the below email please put{" "}
            <span className={"font-bold"}>&#123;PROMO_CODES_INFO&#125;</span> -
            that part in the email will be replaced by promo code information.
          </p>
          <HtmlBuilder onReady={onReady} />
          <div>
            <button className={"btn btn-primary"}>Save</button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
