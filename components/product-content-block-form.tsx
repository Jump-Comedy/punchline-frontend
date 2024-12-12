import { Form, Formik } from "formik";
import React, { useState } from "react";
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
  const [text, setText] = useState<string>(
    product_content_block ? product_content_block.content_block.text : "",
  );

  const onSubmit = useErrorHandler(
    async (values: SaveProductContentBlockRequest) => {
      const updated_values = { ...values, text };
      if (product_content_block) {
        await update(updated_values).unwrap();
      } else {
        await create(updated_values).unwrap();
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
                  url: product_content_block.content_block.url,
                  title: product_content_block.content_block.title,
                  product_content_block_id: product_content_block.id,
                  type: product_content_block.type,
                }
              : {
                  text: "",
                  title: "",
                  url: "",
                  is_shown_on_events: true,
                  product_id: product_id,
                  type: "quick-links",
                }
          }
        >
          {(props) => (
            <Form className={"flex gap-y-3 flex-col"}>
              <p>
                If the URL is specified, the button will point to that link. If
                Content is specified, then the button will open the content in a
                popup. Title will be the button text.
              </p>
              <TextInput name="title" label="Title" required={true} />
              <TextInput name="url" label="URL (optional)" />
              <TiptapEditor
                label={"Content (optional)"}
                content={props.values.text}
                onUpdate={(html: string) => setText(html)}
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
