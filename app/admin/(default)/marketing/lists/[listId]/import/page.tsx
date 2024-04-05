"use client";
import { Form, Formik } from "formik";
import { toast } from "react-toastify";
import { toastOptions } from "../../../../../../../utils/toast-options";
import { FileInput } from "../../../../../../../components/forms/file-input";
import * as React from "react";
import { useState } from "react";
import {
  useGetMailingListQuery,
  useImportSubscribersIntoListMutation,
} from "../../../../../../../store/apiSlice";
import { PageName } from "../../../../../../../components/page-name";
import { MarketingTabs } from "../../../../../../../components/mailing-list-tabs";
import { useRouter } from "next/navigation";

export default function Page({ params }: any) {
  const [importSubscribersIntoList] = useImportSubscribersIntoListMutation();
  const router = useRouter();
  const { data: mailingList } = useGetMailingListQuery(params.listId);
  const [submitting, setSubmitting] = useState(false);
  if (!mailingList) return <div>Loading...</div>;
  return (
    <div>
      <MarketingTabs activeId={"lists"} />
      <PageName title={`Import Subscribers`} />
      <p className={"mb-4"}>
        Please select a file to upload. The file must be comma-delimited and
        must have an &apos;email&apos; and &apos;name&apos; header in the first
        row. Here is an example:
      </p>
      <pre className={"whitespace-pre-line bg-gray-100 p-4 max-w-fit"}>
        name,email
        <br />
        ahmed reza,ahmed.reza@example.com
        <br />
        shelly smith,shelly.smith@example.com
      </pre>
      <Formik
        initialValues={{ id: "", file: null }}
        onSubmit={async (values) => {
          try {
            setSubmitting(true);
            const formData = new FormData();
            formData.append("file", values.file as unknown as Blob);
            const batchJob = await importSubscribersIntoList({
              mailingListId: mailingList.id,
              formData,
            }).unwrap();
            router.push(`/admin/marketing/lists/import/${batchJob.id}`);
          } catch (e: any) {
            setSubmitting(false);
            toast.warning(e.data.error[0], toastOptions);
          }
        }}
      >
        {(props) => (
          <Form encType="multipart/form-data">
            <div className="flex flex-col gap-y-4 mt-4">
              <FileInput
                name="file"
                className={"file-input w-full max-w-xs file-input-bordered"}
              />
              <button type={"submit"} className={"btn btn-primary max-w-xs"}>
                {submitting ? "Submitting..." : "Upload & Import Subscribers"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
