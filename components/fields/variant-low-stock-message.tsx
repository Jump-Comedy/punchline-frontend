import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";
import { ProductVariant } from "@models/models";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";
import GridItem from "@components/grid-item";
import CopyToClipboard from "@components/copy-to-clipboard";
import { FaCopy } from "react-icons/fa6";

const Variable = ({
  name,
  description,
}: {
  name: string;
  description: string;
}) => {
  return (
    <>
      <div className={"flex flex-col"}>
        <div className={"flex items-center gap-x-1"}>
          <div className={"font-semibold"}>&#123;&#123;{name}&#125;&#125;</div>
          <div>
            <CopyToClipboard
              text={`{{${name}}}`}
              message={"Variable copied to clipboard"}
            >
              <FaCopy className={"text-gray-500"} />
            </CopyToClipboard>
          </div>
        </div>
        <div>{description}</div>
      </div>
    </>
  );
};
export default function VariantLowStockMessage({
  variant,
  onSave,
}: {
  variant: ProductVariant;
  onSave: () => void;
}) {
  const { saveVariantAttribute } = useUpdateVariantAttribute({
    variant_id: variant.id,
    onSave,
  });
  return (
    <GridItem
      label={"Low Stock Message"}
      tooltip={
        "Message that is displayed when inventory falls below threshold."
      }
    >
      <EditableField
        initialValues={{
          name: "low_inventory_message",
          value: variant.low_inventory_message,
          variant_id: variant.id,
        }}
        onSave={saveVariantAttribute}
        display={
          <div>
            {variant.low_inventory_message
              ? variant.low_inventory_message
              : "Only X left"}
          </div>
        }
      >
        {(props: any) => (
          <div className={"w-full"}>
            <p className={"mb-2"}>
              You can use these variables to customize the message:
            </p>
            <div className={"flex flex-col gap-2"}>
              <Variable
                name={"remaining_quantity"}
                description={"Prints the remaining quantity, e.g., 29"}
              />
              <Variable
                name={"remaining_percentage"}
                description={"Prints the remaining percentage, e.g., 29%"}
              />
              <Variable
                name={"remaining_percentage_rounded_to_5"}
                description={
                  "Prints the remaining percentage rounded to the nearest 5, e.g., 30%, 35% and so on"
                }
              />
              <Variable
                name={"quantity_5_or_less_percentage_otherwise"}
                description={
                  "Prints the actual quantity left if it is 5 or less, and\n" +
                  "                percentage otherwise"
                }
              />
            </div>
            <TextInput
              textarea={true}
              name={"value"}
              label={"Low Stock Message"}
            />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
