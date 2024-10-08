import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { TextInput } from "@components/forms/text-input";

export default function ProductOnSaleNotificationEmailMessage({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"On Sale Notification Email Message"}
      tooltip={
        "This message appears in the email that is sent to customers who wanted to be notified when an event goes on-sale."
      }
    >
      <EditableField
        initialValues={{
          name: "on_sale_notification_email_message",
          value: product.on_sale_notification_email_message,
        }}
        onSave={updateProductAttribute}
        display={product.on_sale_notification_email_message}
        emptyDisplay={"No custom message"}
      >
        {(props: any) => (
          <TextInput
            label={
              "Email already contains a greeting, event name and the link to purchase. Only convey here what you really need to."
            }
            textarea={true}
            name={"value"}
          />
        )}
      </EditableField>
    </GridItem>
  );
}
