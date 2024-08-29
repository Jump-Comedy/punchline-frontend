import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { EditableField } from "@components/forms/editable-field";
import TiptapEditor from "@components/tiptap-editor";

export default function ProductOrderEmailMessage({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Order Email Message"}
      tooltip={
        "This message is shown at the top of the email received by the customer when they place an order."
      }
    >
      <EditableField
        initialValues={{
          name: "order_email_message",
          value: product.order_email_message,
        }}
        onSave={updateProductAttribute}
        display={
          <div>
            {product.order_email_message ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: product.order_email_message
                    ? product.order_email_message.length >= 500
                      ? `${product.order_email_message.substring(0, 500)}...`
                      : product.order_email_message
                    : "",
                }}
              ></div>
            ) : (
              <div>No custom message</div>
            )}
          </div>
        }
      >
        {(props: any) => (
          <div className={"w-full"}>
            <TiptapEditor
              onUpdate={(html: string) => {
                props.setFieldValue("value", html);
              }}
              content={product.order_email_message as string}
            />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
