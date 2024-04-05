"use client";
import * as React from "react";
import Link from "next/link";
import { ToastContainer } from "react-toastify";
import { EventTabs } from "../../../../../../components/event-tabs";
import { PageNameNew } from "../../../../../../components/page-name-new";
import useProduct from "../../../../../../hooks/product";
import Discounts from "../../../../../../components/discounts";
import useProductDiscounts from "../../../../../../hooks/product-discounts";

export default function Page({ params }: any) {
  const product = useProduct(params.productId);
  const { discounts, refetch } = useProductDiscounts(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <div className="text-sm breadcrumbs mb-2">
        <ul>
          <li>
            <Link href={"/admin/events"}>Manage Events</Link>
          </li>
          <li>Promo Codes for {product?.title}</li>
        </ul>
      </div>
      <PageNameNew title={"Promo Codes"}>
        <EventTabs activeId={"discounts"} product={product} />
      </PageNameNew>
      <p className={"mb-2"}>
        This page shows event-level discounts. To see discounts the whole
        account, go to{" "}
        <Link href={"/admin/discounts"} className={"pl-1 link"}>
          Account Discounts
        </Link>
        .
      </p>
      <Discounts
        onChange={() => refetch()}
        discounts={discounts}
        productId={params.productId}
      />
    </>
  );
}
