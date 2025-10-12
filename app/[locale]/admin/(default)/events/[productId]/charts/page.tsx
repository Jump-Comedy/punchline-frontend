"use client";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import { useState } from "react";
import BarChart from "@components/charts/bar-chart";
import ReportSelectionOptions from "@components/report-selection-options";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import {
  useGetOrderCountMutation,
  useGetRevenueAnalyticsMutation,
  useGetTicketsSoldCountMutation,
} from "@store/reportingSlice";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import ChartsDisclaimer from "@components/charts-disclaimer";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const account = useSelector(selectAccount);
  const [getRevenueAnalytics] = useGetRevenueAnalyticsMutation();
  const [getOrderCount] = useGetOrderCountMutation();
  const [getTicketsSoldCount] = useGetTicketsSoldCountMutation();
  const [revenueData, setRevenueData] = useState([]);
  const [orderTotalData, setOrderTotalData] = useState([]);
  const [ticketsSoldData, setTicketsSoldData] = useState([]);
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !account || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Charts for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Sales & Order Charts: ${product.title}`}>
        <EventTabs activeId={"charts"} product={product} />
      </PageNameNew>
      <ChartsDisclaimer />

      <div className={"flex gap-6 flex-wrap-reverse place-content-center"}>
        <div className={"w-full flex flex-col"}>
          <BarChart title={"Sales Revenue"} data={revenueData} />
          <BarChart title={"Order Volume"} data={orderTotalData} />
          <BarChart title={"Tickets Sold"} data={ticketsSoldData} />
        </div>
        <div>
          <ReportSelectionOptions
            onChange={async (values) => {
              setRevenueData(
                await getRevenueAnalytics({
                  ...values,
                  productId: product.id,
                  accountId: account.id,
                }).unwrap(),
              );
              setOrderTotalData(
                await getOrderCount({
                  ...values,
                  productId: product.id,
                  accountId: account.id,
                }).unwrap(),
              );
              setTicketsSoldData(
                await getTicketsSoldCount({
                  ...values,
                  productId: product.id,
                  accountId: account.id,
                }).unwrap(),
              );
            }}
          />
        </div>
      </div>
    </>
  );
}
