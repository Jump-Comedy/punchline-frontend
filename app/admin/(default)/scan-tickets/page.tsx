"use client";
import useProductsToManage from "../../../../hooks/products-to-manage";
import { EventListFilterTypes } from "../../../../models/models";
import MiniAdminProductView from "../../../../components/mini-admin-product-view";
import { PageNameNew } from "../../../../components/page-name-new";

export default function Page() {
  const products = useProductsToManage(EventListFilterTypes.SHOW_UPCOMING);
  if (!products) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Scan Tickets"} />
      {products.map((p) => (
        <MiniAdminProductView
          key={p.id}
          product={p}
          showScanOptionOnly={true}
        />
      ))}
    </>
  );
}
