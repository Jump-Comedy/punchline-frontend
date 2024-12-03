import React from "react";

import { ComponentConfig } from "@measured/puck";
import { Product } from "@models/models";
import product from "@components/puck/page-builder/fields/event-product";
import ProductDisplay from "@components/product-display";

export type EventProductProps = {
  product?: Product;
};

export const EventProductComponent: ComponentConfig<EventProductProps> = {
  label: "Single Event",
  fields: {
    product,
  },

  render: ({ product }: EventProductProps) => {
    if (!product)
      return (
        <div className={"p-2 text-center w-full border b-1"}>
          Select a product from the sidebar
        </div>
      );
    return <ProductDisplay product={product} />;
  },
};
