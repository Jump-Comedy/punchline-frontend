import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import TiptapEditor from "@components/tiptap-editor";

export default function ProductDescription({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Description"}>
      <EditableField
        initialValues={{
          name: "description",
          value: product.description,
        }}
        onSave={updateProductAttribute}
        display={
          <div
            dangerouslySetInnerHTML={{
              __html: product.description
                ? product.description.length >= 500
                  ? `${product.description.substring(0, 500)}...`
                  : product.description
                : "",
            }}
          ></div>
        }
      >
        {(props: any) => (
          <TiptapEditor
            onUpdate={(html: string) => {
              props.setFieldValue("value", html);
            }}
            content={product.description as string}
          />
        )}
      </EditableField>
    </GridItem>
  );
}
