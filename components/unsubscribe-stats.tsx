import { useGetUnsubscribeStatsQuery } from "../store/apiSlice";
import BasicStat from "./basic-stat";
import * as React from "react";

export default function UnsubscribeStats({
  mailingListId,
}: {
  mailingListId: string;
}) {
  const { data: stats } = useGetUnsubscribeStatsQuery(mailingListId);
  if (!stats) return <div>Loading...</div>;
  return (
    <>
      <div className={"flex flex-wrap gap-4"}>
        <BasicStat
          headline={"Total"}
          metric={stats.total}
          detail={"All-time"}
        />
        <BasicStat
          headline={"Last Week"}
          metric={stats.inLastWeek}
          detail={"Last 7 days"}
        />
        <BasicStat
          headline={"Last Month"}
          metric={stats.inLastMonth}
          detail={"Last 30 days"}
        />
      </div>
    </>
  );
}
