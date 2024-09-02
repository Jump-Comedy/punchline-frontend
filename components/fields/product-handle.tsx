import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { TextInput } from "@components/forms/text-input";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function ProductHandle({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"URL"}>
      <EditableField
        initialValues={{ name: "handle", value: product.handle }}
        onSave={updateProductAttribute}
        display={
          <div className={"flex flex-2 items-center gap-x-2"}>
            <div>jumpcomedy.com/e/{product.handle}</div>
            <div>
              <a
                target={"_blank"}
                href={`https://www.jumpcomedy.com/e/${product.handle}`}
              >
                <FaExternalLinkAlt />
              </a>
            </div>
          </div>
        }
      >
        {(props: any) => (
          <div className={"flex join items-center"}>
            <div className={"join-item bg-gray-200 p-3 text-sm rounded"}>
              jumpcomedy.com/e/
            </div>
            <div className={"w-full  join-item"}>
              <TextInput additionalClassNames={"text-sm"} name={"value"} />
            </div>
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
