import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import DatePickerField from "@components/date-picker-field";
import { formatDate } from "@jumpcomedy/utils";

export default function ProductPassDates({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Pass Dates"}
      tooltip={
        "You can optionally specify a start date, end date or both. The pass can only be used during those dates."
      }
    >
      <EditableField
        initialValues={{
          passStartsAt: product.passStartsAt
            ? new Date(product.passStartsAt)
            : null,
          passEndsAt: product.passEndsAt ? new Date(product.passEndsAt) : null,
        }}
        onSave={async (value) => {
          await updateProductAttribute({
            name: "pass_dates",
            value: JSON.stringify(value),
          });
        }}
        display={
          <div>
            {product.passStartsAt && product.passEndsAt && (
              <div>
                {formatDate(product.passStartsAt)} to{" "}
                {formatDate(product.passEndsAt)}
              </div>
            )}
            {!product.passStartsAt && !product.passEndsAt && (
              <div>No date limits</div>
            )}
            {product.passStartsAt && !product.passEndsAt && (
              <div>Valid starting on {formatDate(product.passStartsAt)} </div>
            )}
            {!product.passStartsAt && product.passEndsAt && (
              <div>Valid until {formatDate(product.passEndsAt)}</div>
            )}
          </div>
        }
      >
        {(props: any) => (
          <div>
            <DatePickerField
              key={"passStartsAt"}
              selected={props.values.passStartsAt}
              name={"passStartsAt"}
              formProps={props}
              label={"Starts At"}
            />
            <DatePickerField
              key={"passEndsAt"}
              selected={props.values.passEndsAt}
              name={"passEndsAt"}
              formProps={props}
              label={"Ends At"}
            />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
