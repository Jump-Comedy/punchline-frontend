"use client";
import useProductsToManage from "@hooks/products-to-manage";
import { EventListFilterTypes } from "@models/models";
import MiniAdminProductView from "@components/mini-admin-product-view";
import { PageNameNew } from "@components/page-name-new";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  useDocumentTitle("Scan Tickets");
  const products = useProductsToManage(EventListFilterTypes.SHOW_UPCOMING);
  if (!products) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Scan Tickets"} />
      {products.map((p) => (
        <MiniAdminProductView
          hidePastShowtimes={true}
          key={p.id}
          product={p}
          showScanOptionOnly={true}
        />
      ))}
    </>
  );
}
