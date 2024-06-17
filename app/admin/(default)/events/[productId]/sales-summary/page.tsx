"use client";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import { useEffect, useState } from "react";
import useProduct from "@hooks/product";
import {
  useGetSingleProductSalesSummaryQuery,
  useLazyEncryptStringQuery,
} from "@store/apiSlice";
import SalesSummary from "@components/sales-summary";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import CopyUrl from "@components/copy-url";

export default function Page({ params }: any) {
  const product = useProduct(params.productId);
  const { data: items } = useGetSingleProductSalesSummaryQuery(
    params.productId,
  );
  const [encryptString] = useLazyEncryptStringQuery();
  const [encryptedProductId, setEncryptedProductId] = useState("");

  useEffect(() => {
    const load = async () => {
      const result = (await encryptString(params.productId)).data?.value;
      setEncryptedProductId(result as string);
    };
    load();
  }, [params.productId, encryptString]);

  if (!product || !items) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Sales Summary for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Sales Summary"}>
        <EventTabs activeId={"sales-summary"} product={product} />
      </PageNameNew>
      <div className={"flex justify-end mb-2"}>
        <CopyUrl
          path={`/store/product/${encodeURIComponent(encryptedProductId)}/sales-summary`}
        >
          <div className={"btn btn-primary btn-sm"}>
            Copy Public Sales Summary Link
          </div>
        </CopyUrl>
      </div>

      <SalesSummary items={items} />
    </>
  );
}
