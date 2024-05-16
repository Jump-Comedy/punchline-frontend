import React from "react";

import { ComponentConfig } from "@measured/puck";
import SelectBrandLogo from "@components/puck/page-builder/components/select-brand-logo";
import Image from "next/image";
import SelectImageOptions from "@components/puck/page-builder/components/select-image-options";
import {
  imageClassNames,
  imageDefaults,
  ImageProps,
  imageStyleProps,
} from "@components/puck/page-builder/formatting/image-options";

export type BrandLogoProps = {
  url?: string;
  image: ImageProps;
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
    image: {
      type: "custom",
      render: ({ onChange, field, value }) => {
        return <SelectImageOptions values={value} onChange={onChange} />;
      },
    },
  },
  defaultProps: {
    image: imageDefaults,
  },

  render: ({ url, image }: BrandLogoProps) => {
    if (!url)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a brand from the sidebar
        </div>
      );
    return (
      <div>
        <Image
          className={imageClassNames(image)}
          style={{ ...imageStyleProps(image) }}
          alt={""}
          src={url}
          width={400}
          height={400}
        />
      </div>
    );
  },
};
