"use client";
import {
  useGetTemplateQuery,
  useUpdateTemplateMutation,
} from "../../../../../../store/apiSlice";
import TemplateFormFields, {
  TemplateValues,
} from "../../../../../../components/template-form-fields";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../../../../../utils/toast-options";
import { FormModes } from "../../../../../../models/models";
import { PageName } from "../../../../../../components/page-name";
import * as React from "react";
import { GigSheetFormFieldsPreamble } from "../../../../../../components/gig-sheet-form-fields-preamble";

export default function Page({ params }: any) {
  const [updateTemplate] = useUpdateTemplateMutation();
  const { data: template } = useGetTemplateQuery(params.templateId);

  const updateGigSheetTemplateHandler = async (values: TemplateValues) => {
    try {
      await updateTemplate({
        ...values,
        id: params.templateId,
        type: "gig-sheet",
      }).unwrap();
      toast.success("Successfully update gig sheet", toastOptions);
    } catch (e: any) {
      toast.warning("Could not update gig sheet", toastOptions);
    }
  };

  if (!template) return <div>Loading...</div>;
  return (
    <>
      <PageName title={"Edit Gig Sheet"} />
      <GigSheetFormFieldsPreamble />
      <TemplateFormFields
        mode={FormModes.UPDATE}
        initialValues={{
          editorContent: template.editorContent,
          name: template.name,
          text: template.text,
        }}
        onSubmit={updateGigSheetTemplateHandler}
        submitButtonText={"Update"}
      />
      <ToastContainer />
    </>
  );
}
