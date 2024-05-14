import React from "react";

import { ComponentConfig } from "@measured/puck";
import SelectBrandLogo from "@components/puck/page-builder/components/select-brand-logo";
import Image from "next/image";

export type BrandLogoProps = {
  url: string;
};

export const BrandLogo: ComponentConfig<BrandLogoProps> = {
  label: "Brand Logo",
  fields: {
    url: {
      type: "custom",
      render: ({ onChange }) => {
        return <SelectBrandLogo onSelectBrandLogo={onChange} />;
      },
    },
  },

  render: ({ url }: BrandLogoProps) => {
    if (!url)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a brand from the sidebar
        </div>
      );
    return (
      <div>
        <Image alt={""} src={url} width={400} height={400} />
      </div>
    );
  },
};
