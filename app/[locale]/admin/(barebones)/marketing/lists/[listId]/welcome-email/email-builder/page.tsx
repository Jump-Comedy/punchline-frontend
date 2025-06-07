"use client";
import * as React from "react";
import useMailingList from "@hooks/mailing-lists";
import { useRouter } from "next/navigation";
import useUpdateEmailContent from "@hooks/update-email-content";
import { Form, Formik } from "formik";
import HtmlBuilder from "@components/html-builder";
import { useState } from "react";
import Link from "next/link";
import { useGetMailingListQuery } from "@store/adsSlice";

export default function Page({ params }: any) {
  const { data: mailing_list } = useGetMailingListQuery(params.listId);
  const router = useRouter();
  const [editor, setEditor] = useState();

  const { updateContent } = useUpdateEmailContent();
  const onReady = async (editor: any) => {
    setEditor(editor);
    if (mailing_list && editor) {
      // @ts-ignore
      editor.editor.loadDesign(mailing_list.welcome_email.content);
    }
  };

  const submit = async (values: any) => {
    if (!mailing_list) return;
    // @ts-ignore
    editor.editor.exportHtml(async (data: any) => {
      const { design, html } = data;
      await updateContent({
        email_id: mailing_list.welcome_email.id,
        content: design,
        body: html,
      });
    });
    router.push(`/admin/marketing/lists/${mailing_list.id}/settings`);
  };

  if (!mailing_list) return <div>Loading...</div>;
  return (
    <div className={"p-4"}>
      <Formik initialValues={{}} onSubmit={submit}>
        {(props) => (
          <Form className={"flex flex-col gap-y-6"}>
            <div className="flex justify-center gap-2">
              <Link
                href={`/admin/marketing/lists/${mailing_list.id}/settings`}
                className="btn"
              >
                Back
              </Link>
              <button className="btn btn-primary">Save</button>
            </div>
            <div>
              <HtmlBuilder onReady={onReady} />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
