import { useSelector } from "react-redux";
import { selectAccount } from "../../store/account-slice";
import {
  useAddActionToAutomationMutation,
  useGetAutomationQuery,
} from "../../store/apiSlice";
import HtmlBuilder from "../html-builder";
import { useCallback, useState } from "react";
import { Form, Formik, FormikValues } from "formik";
import { useToastErrorHandler } from "../../hooks/toast-error-handler";
import { HtmlExport } from "react-email-editor";
import {
  ActionNew,
  ActionValues,
  Automation,
  Trigger,
  TriggerValues,
} from "../../models/models";
import { TextInput } from "../forms/text-input";
import { useRouter } from "next/navigation";
import { AutomationTriggerActionValues } from "./tradable-bits-game-played-trigger-details";
import { SelectInput } from "../forms/select-input";
import { TRUE_OR_FALSE } from "../../utils/reference";

type SendPromoCodeActionDetailsProps = {
  automationId: string;
};

export function getAutomationPayload(
  automation: Automation,
  triggerOrAction: Trigger | ActionNew,
  values: any,
): AutomationTriggerActionValues {
  return {
    accountId: automation.account.id,
    automationId: automation.id,
    staticFields: extractAutomationValuesForSubmission(
      triggerOrAction.type.fields.staticFields,
      values,
    ),
    dynamicFields: triggerOrAction.type.fields.dynamicFields.map((f) => ({
      name: f.name,
    })),
  };
}

export function extractAutomationValues(
  automation: Automation,
  type: "trigger" | "action",
) {
  const result: any = {};
  let fields, values;
  if (type === "trigger") {
    fields = automation.trigger.type.fields.staticFields;
    fields = fields.concat(automation.trigger.type.fields.dynamicFields);
    values = automation.trigger.values;
  } else {
    fields = automation.action.type.fields.staticFields;
    fields = fields.concat(automation.action.type.fields.dynamicFields);
    values = automation.action.values;
  }
  for (const f of fields) {
    result[f.name] = values.find((v) => v.fieldName === f.name)?.fieldValue;
  }
  result["automationId"] = automation.id;
  result["accountId"] = automation.account.id;
  console.log("result is ", result);
  return result;
}

export function extractAutomationValuesForSubmission(
  fieldList: { name: string; type: string }[],
  values: any,
): { name: string; value: string }[] {
  const result: { name: string; value: string }[] = [];
  for (const f of fieldList) {
    const found = values[f.name];
    if (found !== undefined) {
      result.push({ name: f.name, value: found });
    }
  }
  return result;
}

export const dynamicTriggerFields = (automation: Automation) => {
  return automation.trigger?.values.filter((t) => t.fieldValue === null);
};

export const dynamicActionFields = (automation: Automation) => {
  return automation.action?.values.filter((t) => t.fieldValue === null);
};

export default function SendPromoCodeActionDetails({
  automationId,
}: SendPromoCodeActionDetailsProps) {
  const account = useSelector(selectAccount);
  const { data: automation } = useGetAutomationQuery(automationId);
  const [editor, setEditor] = useState();
  const [addActionToAutomation] = useAddActionToAutomationMutation();
  const router = useRouter();

  const save = useToastErrorHandler(async (values: FormikValues) => {
    if (!account || !automation) return;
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
      if (automation.action?.type.identifier === "send-promo-code") {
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
      <p>
        The below email is what will get sent when the trigger you specified
        happens.
        {(dynamicTriggerFields(automation).length !== 0 ||
          dynamicActionFields(automation).length !== 0) && (
          <>
            <p>
              You can use the following tags in the fields below and they will
              be replaced with the appropriate values in the email:
            </p>
            {dynamicTriggerFields(automation).map((v) => (
              <div className={"badge mx-1"} key={v.id}>
                &#123;{v.fieldName}&#125;
              </div>
            ))}
            {dynamicActionFields(automation).map((v) => (
              <div className={"badge mx-1"} key={v.id}>
                &#123;{v.fieldName}&#125;
              </div>
            ))}
          </>
        )}
      </p>
      <Formik
        initialValues={{
          ...extractAutomationValues(automation, "action"),
        }}
        onSubmit={save}
      >
        <Form className={"flex flex-col gap-y-4 max-w-md"}>
          <TextInput name={"discountCodeValue"} label={"Promo Code Value"} />
          <SelectInput
            options={TRUE_OR_FALSE}
            optionDisplayField={"name"}
            optionValueField="id"
            name={"restrictToSpecificEvents"}
            label={"Restrict to Specific Events"}
          />
          <TextInput name={"discountCodePrefix"} label={"Promo Code Prefix"} />
          <TextInput name={"email"} label={"Email"} />
          <TextInput name={"emailSubject"} label={"Subject"} />
          <TextInput name={"emailFromName"} label={"Email From Name"} />
          <HtmlBuilder onReady={onReady} />
          <div>
            <button className={"btn btn-primary"}>Save</button>
          </div>
        </Form>
      </Formik>
    </div>
  );
}
