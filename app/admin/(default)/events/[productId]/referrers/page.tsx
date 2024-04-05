"use client";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  useGetProductQuery,
  useLazyGetProductReferrersQuery,
} from "../../../../../../store/apiSlice";
import { GoogleAnalyticsTable } from "../../../../../../components/google-analytics-table";
import Link from "next/link";
import { EventTabs } from "../../../../../../components/event-tabs";
import { PageNameNew } from "../../../../../../components/page-name-new";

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
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/events"}>Manage Events</Link>
          </li>
          <li>Traffic Sources</li>
        </ul>
      </div>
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
