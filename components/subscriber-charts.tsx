"use client";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import ReportSelectionOptions from "./report-selection-options";
import { selectAccount } from "../store/account-slice";
import { useGetSubscriberCountMutation } from "../store/reportingSlice";
import BarChart from "./charts/bar-chart";
import { useSubscriptionCities } from "../hooks/subscription-cities";
import { SelectInput } from "./forms/select-input";

export default function SubscriberCharts() {
  const account = useSelector(selectAccount);
  const [getSubscriberCount] = useGetSubscriberCountMutation();
  const [subscriberCount, setSubscriberCount] = useState<any[]>([]);
  const [subscriberCumulativeSum, setSubscriberCumulativeSum] = useState<any[]>(
    [],
  );
  const cities = useSubscriptionCities();

  if (!account) return <div>Loading...</div>;

  return (
    <>
      <div className={"flex gap-6 flex-wrap-reverse place-content-center"}>
        <div className={"w-full flex flex-col"}>
          <BarChart
            title={"New Subscribers by Time Period"}
            data={subscriberCount}
          />
          <BarChart
            title={"Overall Subscriber Growth"}
            data={subscriberCumulativeSum}
          />
        </div>
        <div>
          <ReportSelectionOptions
            onChange={async (values) => {
              const data: { value: number; label: string }[] =
                await getSubscriberCount({
                  ...values,
                  accountId: account.id,
                }).unwrap();
              setSubscriberCount(data);
              const cummulativeSumFunc = (
                (sum) => (value: number) =>
                  (sum += value)
              )(0);
              const dataValues = data.map((d) => d.value);
              const cumulativeSum = dataValues.map(cummulativeSumFunc);
              const withCumulativeSum: any[] = data.map((v, i) => {
                return { label: v.label, value: cumulativeSum[i] };
              });
              setSubscriberCumulativeSum(withCumulativeSum);
            }}
          >
            <div className={"flex flex-col"}>
              <div className={"text-xs"}>Cities</div>
              <SelectInput
                className={"text-xs"}
                name={"city"}
                options={cities}
                defaultDisplay={"All Cities"}
              />
            </div>
          </ReportSelectionOptions>
        </div>
      </div>
    </>
  );
}
