"use client";
import { PageName } from "../../../../../../components/page-name";
import { Form, Formik } from "formik";
import { TextInput } from "../../../../../../components/forms/text-input";
import HtmlBuilder from "../../../../../../components/html-builder";
import * as React from "react";
import { useCallback, useState } from "react";
import { useSaveReviewEmailMutation } from "../../../../../../store/apiSlice";
import { ReviewEmailStrategy } from "../../../../../../models/models";
import { SelectInput } from "../../../../../../components/forms/select-input";
import { REVIEW_EMAIL_STRATEGIES } from "../../../../../../utils/reference";
import { AccountSettingsTab } from "../../../../../../components/account-settings-tab";
import { useAccount } from "../../../../../../hooks/account";
import toast from "react-hot-toast";
import SendPostShowPreviewEmail from "@components/send-post-show-preview-email";

export type ReviewEmailValues = {
  reviewEmailSubject: string;
  reviewEmailEditorContent?: string; // as it can't be part of initial values
  reviewEmailBody?: string;
  reviewEmailStrategy: ReviewEmailStrategy;
  accountId: string;
};
export default function Page() {
  const [editor, setEditor] = useState();
  const [saveReviewEmail] = useSaveReviewEmailMutation();
  const { account } = useAccount();
  const save = async (values: ReviewEmailValues) => {
    // @ts-ignore
    editor.editor.exportHtml(async (data: any) => {
      const { design, html } = data;
      values.reviewEmailBody = html;
      values.reviewEmailEditorContent = JSON.stringify(design);
      try {
        await saveReviewEmail(values).unwrap();
        toast.success("Saved email");
        if (account?.reviewEmailEditorContent) {
          // @ts-ignore
          editor.editor.loadDesign(
            // @ts-ignore
            JSON.parse(r.data?.reviewEmailEditorContent),
          );
        }
      } catch (e: any) {
        toast.error(e.data.error[0]);
      }
    });
  };
  const onReady = useCallback(
    async (editor: any) => {
      setEditor(editor);
      if (!account) return;
      if (account.reviewEmailEditorContent) {
        // @ts-ignore
        editor.editor.loadDesign(JSON.parse(account.reviewEmailEditorContent));
      }
    },
    [account],
  );

  if (!account) return <div>Loading...</div>;

  return (
    <>
      <AccountSettingsTab activeId={"review-email"} />
      <PageName title={"After Show Ask Customer for Rating Email Settings"} />
      <p className={"mb-2"}>
        After each show we send the customer an email with comic socials and ask
        for a review which can be seen under the <em>Reviews</em> menu. Please
        enter the following code somewhere in the email you design below:{" "}
        <strong>RATINGS_WIDGET</strong> (that is where the rating widget will
        appear along with links to any comic socials).
      </p>
      <SendPostShowPreviewEmail>
        <div className={"btn btn-sm btn-secondary"}>Send Test Email</div>
      </SendPostShowPreviewEmail>
      <Formik
        initialValues={{
          accountId: account.id,
          reviewEmailStrategy: account.reviewEmailStrategy,
          reviewEmailSubject: account.reviewEmailSubject,
        }}
        onSubmit={save}
      >
        {(props) => (
          <Form>
            <div className={"flex flex-col gap-y-4 max-w-xl"}>
              <SelectInput
                label={"What type of email should the customer receive?"}
                name={`reviewEmailStrategy`}
                optionDisplayField="name"
                optionValueField="id"
                options={REVIEW_EMAIL_STRATEGIES}
              />
              <TextInput label={"Subject"} name={"reviewEmailSubject"} />
              <div>
                <HtmlBuilder onReady={onReady} />
              </div>
              <div>
                <button className={"btn btn-primary"}>Save</button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
