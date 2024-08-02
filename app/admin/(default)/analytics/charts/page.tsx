"use client";
import { PageNameNew } from "../../../../../components/page-name-new";
import React, { useState } from "react";
import ReportSelectionOptions from "../../../../../components/report-selection-options";
import {
  useGetOrderCountMutation,
  useGetRevenueAnalyticsMutation,
  useGetTicketsSoldCountMutation,
} from "../../../../../store/reportingSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../store/account-slice";
import BarChart from "../../../../../components/charts/bar-chart";
import { OrderTabs } from "../../../../../components/order-tabs";
import ChartsDisclaimer from "@components/charts-disclaimer";

export default function Page() {
  const account = useSelector(selectAccount);
  const [getRevenueAnalytics] = useGetRevenueAnalyticsMutation();
  const [getOrderCount] = useGetOrderCountMutation();
  const [getTicketsSoldCount] = useGetTicketsSoldCountMutation();
  const [revenueData, setRevenueData] = useState([]);
  const [orderTotalData, setOrderTotalData] = useState([]);
  const [ticketsSoldData, setTicketsSoldData] = useState([]);

  if (!account) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Charts"} />
      <OrderTabs activeId={"charts"} />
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
                  accountId: account.id,
                }).unwrap(),
              );
              setOrderTotalData(
                await getOrderCount({
                  ...values,
                  accountId: account.id,
                }).unwrap(),
              );
              setTicketsSoldData(
                await getTicketsSoldCount({
                  ...values,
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
