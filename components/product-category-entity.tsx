import { EventDisplayMode, Product, ProductCategory } from "@models/models";
import { EventListWithTabs } from "./event-list-with-tabs";
import * as React from "react";

type ProductCategoryEntityProps = {
  productCategory: ProductCategory;
  products: Product[];
};
export default function ProductCategoryEntity({
  productCategory,
  products,
}: ProductCategoryEntityProps) {
  return (
    <div>
      <div className="mb-2 flex gap-6 flex-wrap flex-col md:flex-row justify-between items-center border-gray-200 bordered border-2 p-4 rounded-xl">
        <div className={"flex flex-col md:flex-row items-center gap-6"}>
          <div className={"h-full text-center"}>
            <div className={"font-bold text-2xl"}>{productCategory.name}</div>
            {productCategory.description && (
              <div className={"m-1"}>{productCategory.description}</div>
            )}
          </div>
        </div>
      </div>
      <EventListWithTabs
        basePath={`/${productCategory.handle}`}
        showEventDisplayOptions={true}
        eventDisplayMode={EventDisplayMode.LIST}
        products={products}
      />
    </div>
  );
}
