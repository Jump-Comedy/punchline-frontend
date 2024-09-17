"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import { useGetProductQuery } from "../../../../../../store/apiSlice";
import { useLazyGetProductReferrersQuery } from "../../../../../../store/adsSlice";
import { GoogleAnalyticsTable } from "../../../../../../components/google-analytics-table";
import Link from "next/link";
import { EventTabs } from "../../../../../../components/event-tabs";
import { PageNameNew } from "../../../../../../components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const [getProductReferrers] = useLazyGetProductReferrersQuery();
  const [data, setData] = useState();
  const { data: product } = useGetProductQuery(params.productId);

  useEffect(() => {
    const load = async () => {
      const data = (await getProductReferrers(params.productId)).data;
      setData(data);
    };
    load();
  }, [getProductReferrers, params.productId]);
  if (!data || !product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Traffic Sources for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Traffic Sources"}>
        <EventTabs activeId={"analytics"} product={product} />
      </PageNameNew>

      <div className={"bg-gray-100 p-3 mb-6"}>
        Information on this page is updated approximately daily.
      </div>
      <h2 className={"text-2xl pb-8"}>
        Traffic Sources for Event Page (Last 30 days)
      </h2>
      <GoogleAnalyticsTable data={data} />
    </>
  );
}
