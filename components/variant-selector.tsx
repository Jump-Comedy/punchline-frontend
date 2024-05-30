import useProductsToManage from "@hooks/products-to-manage";
import { EventListFilterTypes } from "@models/models";
import Select, { MultiValue, SingleValue } from "react-select";
import { getVariantShowtimeOnly } from "@components/variant-info";
import * as React from "react";
import _ from "lodash";

export type SelectedVariantInfo = { id: string; title: string };

export default function VariantSelector({
  onChange,
  defaultValue,
  isMulti,
}: {
  defaultValue?: any;
  isMulti: boolean;
  onChange: (
    selected_variant: SelectedVariantInfo | SelectedVariantInfo[],
  ) => void;
}) {
  const allProducts = useProductsToManage(EventListFilterTypes.SHOW_ALL);

  if (!allProducts) return <div>Loading...</div>;
  return (
    <div>
      <Select
        isMulti={isMulti}
        defaultValue={defaultValue}
        getOptionLabel={(v: SelectedVariantInfo) => v.title}
        getOptionValue={(v: SelectedVariantInfo) => v.id}
        onChange={(
          variants:
            | MultiValue<SelectedVariantInfo>
            | SingleValue<SelectedVariantInfo>,
        ) => {
          let result;
          if (_.isArray(variants)) {
            onChange(variants.map((v) => ({ id: v.id, title: v.title })));
          } else if (variants) {
            const casted = variants as SingleValue<{
              id: string;
              title: string;
            }>;
            if (casted) {
              onChange({ id: casted.id, title: casted.title });
            }
          }
        }}
        options={allProducts.flatMap((p) =>
          p.variants.map((v) => ({
            id: v.id,
            title: `${p.title} - ${getVariantShowtimeOnly(v)}`,
          })),
        )}
      />
    </div>
  );
}
