import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import {
  useAddActionToAutomationMutation,
  useGetAutomationQuery,
} from "@store/apiSlice";
import { Form, Formik } from "formik";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "../forms/text-input";
import { useRouter } from "next/navigation";
import {
  extractAutomationValues,
  getAutomationPayload,
} from "./send-promo-code-action-details";
import HtmlBuilder from "@components/html-builder";
import { useCallback, useEffect, useState } from "react";
import { SelectInput } from "@components/forms/select-input";
import { useLazyGetPrizesQuery } from "@store/adsSlice";
import { Prize } from "@models/models";

export default function SendContestPrizeActionDetails({
  automationId,
}: {
  automationId: string;
}) {
  const account = useSelector(selectAccount);
  const [addActionToAutomation] = useAddActionToAutomationMutation();
  const { data: automation } = useGetAutomationQuery(automationId);
  const [getPrizes] = useLazyGetPrizesQuery();
  const [prizes, setPrizes] = useState<Prize[]>();
  const [editor, setEditor] = useState();

  const router = useRouter();

  const save = useErrorHandler(async (values: any) => {
    if (!automation) return;
    // @ts-ignore
    editor.editor.exportHtml(async (data: any) => {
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
            editor.editor.loadDesign(JSON.parse(json.fieldValue));
          }
        }
      }
    },
    [automation],
  );

  useEffect(() => {
    if (!automation) return;
    const trigger_values = extractAutomationValues(automation, "trigger");
    if (trigger_values["contestId"]) {
      getPrizes(trigger_values["contestId"]).then((r) => setPrizes(r.data));
    }
  }, [automation]);

  if (!prizes || !automation || !account) return <div>Loading...</div>;
  return (
    <div>
      <Formik
        initialValues={{
          ...extractAutomationValues(automation, "action"),
        }}
        onSubmit={save}
      >
        <Form className={"flex flex-col gap-y-4 max-w-md"}>
          <div
            className={
              "p-5 rounded-xl bg-gray-100 border-2 flex flex-col gap-y-4"
            }
          >
            <TextInput
              name={"max_promo_codes_allowed_per_email"}
              label={
                "Maximum number of promo codes allowed per email (leave blank for unlimited)"
              }
            />
            <TextInput
              name={"marketing_opt_in_promo_code_value"}
              label={"Marketing Opt In Promo Code Value"}
            />
            <SelectInput
              defaultDisplay={"Select Type"}
              defaultDisplayValue=""
              label={"Type of Discount"}
              options={["percentage", "amount"]}
              name={"marketing_opt_in_promo_code_type"}
            />
            <TextInput
              name={"marketingOptInPromoCodeDescription"}
              label={"Marketing Opt In Promo Code Description"}
            />
          </div>
          <div className={"p-5 rounded-xl bg-gray-100 border-2"}>
            <SelectInput
              defaultDisplay={"Select a Prize"}
              optionValueField={"id"}
              optionDisplayField={"name"}
              options={prizes}
              name={"prize_id"}
              label={
                "Apply to a specific prize (leave blank to apply to all prizes)"
              }
            />
            <TextInput
              name={"winner_count"}
              label={"Number of Promo Codes to be sent to winner"}
            />
            <TextInput
              name={"winner_discount_percentage"}
              label={"Winner Promo Code Percentage"}
            />
            <TextInput
              name={"winner_discount_description"}
              label={"Winner Promo Code Description"}
            />
          </div>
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
