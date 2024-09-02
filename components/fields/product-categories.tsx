import useProductCategories from "@hooks/product-categories";
import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { CheckboxInput } from "@components/forms/checkbox-input";
import * as React from "react";
import { ProductCategory } from "@models/models";

type ProductCategoriesProps = {
  hide_if_only_one: boolean;
  categories: ProductCategory[];
  saveHandler: (value: any) => Promise<void>;
};
export default function ProductCategories({
  hide_if_only_one,
  categories,
  saveHandler,
}: ProductCategoriesProps) {
  const { productCategories } = useProductCategories();

  if (!productCategories) return <div></div>;
  return (
    <>
      {((hide_if_only_one && productCategories.length > 1) ||
        !hide_if_only_one) && (
        <GridItem label={"Categories"}>
          <EditableField
            initialValues={{
              name: "product_categories",
              value: categories.map((pc) => pc.id),
            }}
            onSave={saveHandler}
            display={
              <div className={"flex gap-x-2"}>
                {categories.map((pc) => (
                  <div
                    key={pc.id}
                    className={"p-1 text-xs text-black bg-gray-300 rounded"}
                  >
                    {pc.name}
                  </div>
                ))}
              </div>
            }
          >
            {(props: any) => (
              <div>
                {productCategories.map((pc, idx) => (
                  <CheckboxInput
                    key={pc.id}
                    defaultChecked={categories
                      .map((pc) => pc.id)
                      .includes(pc.id)}
                    label={pc.name}
                    name={"value"}
                    value={pc.id}
                  />
                ))}
              </div>
            )}
          </EditableField>
        </GridItem>
      )}
    </>
  );
}
