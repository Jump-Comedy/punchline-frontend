import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { EditableField } from "@components/forms/editable-field";
import { SelectInput } from "@components/forms/select-input";
import { User } from "@models/models";

export default function ProductCreatedBy({
  product,
  onSave,
  users,
}: UpdateProductAttributeComponentProps & { users: User[] }) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Created By"}
      tooltip={
        "The person that created the event. By default, order notifications are sent to this email."
      }
    >
      <EditableField
        initialValues={{
          name: "created_by",
          value: product.createdBy.id,
        }}
        onSave={updateProductAttribute}
        display={product.createdBy.email}
      >
        {(props: any) => (
          <SelectInput
            label={"Created By"}
            name={"value"}
            optionValueField={"id"}
            optionDisplayField={"email"}
            options={users}
          />
        )}
      </EditableField>
    </GridItem>
  );
}
