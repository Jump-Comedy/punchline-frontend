"use client";
import TemplateFormFields, {
  TemplateValues,
} from "@components/template-form-fields";
import { FormModes } from "@models/models";
import { PageName } from "@components/page-name";
import * as React from "react";
import { GigSheetFormFieldsPreamble } from "@components/gig-sheet-form-fields-preamble";
import { useCreateTemplateMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page() {
  const [createTemplate] = useCreateTemplateMutation();

  const addGigSheetTemplateHandler = useErrorHandler(
    async (values: TemplateValues) => {
      await createTemplate({
        type_identifier: "gig-sheet",
        name: values.name,
        text: values.text,
        account_id: values.accountId as string,
        editor_content: values.editorContent as string,
      }).unwrap();
    },
    { successMessage: "Created gig sheet!" },
  );

  return (
    <>
      <PageName title={"Create Gig Sheet"} />
      <GigSheetFormFieldsPreamble />
      <TemplateFormFields
        mode={FormModes.CREATE}
        initialValues={{ type: "gig-sheet", name: "", text: "", accountId: "" }}
        onSubmit={addGigSheetTemplateHandler}
        submitButtonText={"Add"}
      />
    </>
  );
}
