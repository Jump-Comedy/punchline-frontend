import { Form, Formik } from "formik";
import React from "react";
import {
  SaveProductContentBlockRequest,
  useCreateProductContentBlockMutation,
  useUpdateProductContentBlockMutation,
} from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import { TextInput } from "@components/forms/text-input";
import TiptapEditor from "@components/tiptap-editor";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { ProductContentBlock } from "@models/models";

type BrandContentBlockFormProps = {
  onSave: () => void;
  onClose: () => void;
  product_content_block?: ProductContentBlock;
  product_id?: string;
};
export default function ProductContentBlockForm({
  onClose,
  onSave,
  product_content_block,
  product_id,
}: BrandContentBlockFormProps) {
  const [create] = useCreateProductContentBlockMutation();
  const [update] = useUpdateProductContentBlockMutation();

  const onSubmit = useErrorHandler(
    async (values: SaveProductContentBlockRequest) => {
      if (product_content_block) {
        await update(values).unwrap();
      } else {
        await create(values).unwrap();
      }
      onSave();
    },
  );

  return (
    <div className={"modal modal-open"}>
      <div className={"modal-box"}>
        <Formik
          onSubmit={onSubmit}
          initialValues={
            product_content_block
              ? {
                  text: product_content_block.content_block.text,
                  title: product_content_block.content_block.title,
                  product_content_block_id: product_content_block.id,
                  type: product_content_block.type,
                }
              : {
                  text: "",
                  title: "",
                  is_shown_on_events: true,
                  product_id: product_id,
                  type: "quick-links",
                }
          }
        >
          {(props) => (
            <Form className={"flex gap-y-3 flex-col"}>
              <TextInput name="title" label="Title" />
              <TiptapEditor
                content={props.values.text}
                onUpdate={(html: string) => props.setFieldValue("text", html)}
              />

              <div className={"modal-action"}>
                <SubmitCancelActions
                  submitLabel={"Save"}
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
