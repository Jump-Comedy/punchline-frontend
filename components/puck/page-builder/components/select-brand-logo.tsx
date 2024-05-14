import Select, { SingleValue } from "react-select";
import { Brand } from "@models/models";
import * as React from "react";
import useBrands from "@hooks/brands";

export default function SelectBrandLogo({
  onSelectBrandLogo,
}: {
  onSelectBrandLogo: (value: string) => void;
}) {
  const { brands } = useBrands();

  if (!brands) return <div>Loading...</div>;
  if (brands.length === 1) {
    onSelectBrandLogo(brands[0].thumbnail);
    return <div></div>;
  }
  return (
    <div>
      <Select
        placeholder={"Select a brand"}
        classNamePrefix="select"
        getOptionLabel={(option) => option.name}
        options={brands}
        onChange={(e: SingleValue<Brand>) => {
          if (e) {
            onSelectBrandLogo(e.thumbnail);
          }
        }}
      />
    </div>
  );
}
