"use client";
import { EventListFilterTypes } from "@models/models";
import MiniAdminProductView from "@components/mini-admin-product-view";
import { PageNameNew } from "@components/page-name-new";
import { useDocumentTitle } from "usehooks-ts";
import useAdminEvents from "@hooks/admin-events";

export default function Page() {
  useDocumentTitle("Scan Tickets");
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_UPCOMING },
    {
      paginate: false,
    },
  );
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
