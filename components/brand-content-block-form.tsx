import { Form, Formik } from "formik";
import React from "react";
import {
  SaveBrandContentBlockRequest,
  useCreateBrandContentBlockMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";
import TiptapEditor from "@components/tiptap-editor";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { BrandContentBlock } from "@models/models";
import { CheckboxInput } from "@components/forms/checkbox-input";

type BrandContentBlockFormProps = {
  onSave: () => void;
  onClose: () => void;
  brand_content_block?: BrandContentBlock;
  brand_id?: number;
};
export default function BrandContentBlockForm({
  onClose,
  onSave,
  brand_content_block,
  brand_id,
}: BrandContentBlockFormProps) {
  const [create] = useCreateBrandContentBlockMutation();

  const onSubmit = useErrorHandler(
    async (values: SaveBrandContentBlockRequest) => {
      if (brand_content_block) {
      } else {
        await create({ ...values, brand_id }).unwrap();
        onSave();
      }
    },
  );

  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box"}>
        <Formik
          onSubmit={onSubmit}
          initialValues={
            brand_content_block
              ? {
                  text: brand_content_block.content_block.text,
                  title: brand_content_block.content_block.title,
                  is_shown_on_events: brand_content_block.is_shown_on_events,
                }
              : {
                  text: "",
                  title: "",
                  is_shown_on_events: true,
                }
          }
        >
          {(props) => (
            <Form>
              <TextInput name="title" label="Title" />
              <CheckboxInput
                label={"Is Shown on Events?"}
                name={"is_shown_on_events"}
                className={"toggle toggle-success"}
              />
              <TiptapEditor
                content={props.values.text}
                onUpdate={(html: string) => props.setFieldValue("text", html)}
              />

              <div className={"modal-actions"}>
                <SubmitCancelActions
                  onCancel={() => onClose()}
                  submitting={false}
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
