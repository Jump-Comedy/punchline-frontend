"use client";
import * as React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import useUpdateEmailContent from "@hooks/update-email-content";
import { Form, Formik } from "formik";
import HtmlBuilder from "@components/html-builder";
import Link from "next/link";
import { useGetContestQuery } from "@store/adsSlice";

export default function Page({ params }: any) {
  const { data: contest } = useGetContestQuery(params.contestId);
  const router = useRouter();
  const [editor, setEditor] = useState();

  const { updateContent } = useUpdateEmailContent();
  const onReady = async (editor: any) => {
    setEditor(editor);
    if (contest && editor) {
      // @ts-ignore
      editor.editor.loadDesign(
        JSON.parse(contest.discount_codes_email.content),
      );
    }
  };

  const submit = async (values: any) => {
    if (!contest) return;
    // @ts-ignore
    editor.editor.exportHtml(async (data: any) => {
      const { design, html } = data;
      await updateContent({
        email_id: contest.discount_codes_email.id,
        content: JSON.stringify(design),
        body: html,
      });
    });
    router.push(`/admin/contests/${contest.id}/discounts`);
  };

  if (!contest) return <div>Loading...</div>;
  return (
    <div className={"p-4"}>
      <Formik initialValues={{}} onSubmit={submit}>
        {(props) => (
          <Form className={"flex flex-col gap-y-6"}>
            <div className="flex justify-center gap-2">
              <Link
                href={`/admin/contests/${contest.id}/discounts`}
                className="btn"
              >
                Back
              </Link>
              <button className="btn btn-primary">Save</button>
            </div>
            <div>
              <p>
                If you would like promo code information to be embedded in this
                email, please enter the word <strong>PROMO_CODES_INFO</strong>{" "}
                in the email. That part of the email will be replaced with the
                right promo codes.
              </p>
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
