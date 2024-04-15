"use client";
import {
  useGetContestQuery,
  useGetContestWinnersQuery,
} from "../../../../../../store/apiSlice";
import { PageName } from "../../../../../../components/page-name";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import { formatDate } from "../../../../../../utils/date";
import EmptyListState from "../../../../../../components/empty-list-state";
import Link from "next/link";
import * as React from "react";
import { ContestTabs } from "../../../../../../components/contest-tabs";

export default function Page({ params }: any) {
  const { data: winners } = useGetContestWinnersQuery(params.contestId);
  const { data: contest } = useGetContestQuery(params.contestId);

  if (!winners || !contest) return <div>Loading...</div>;
  return (
    <div>
      <ContestTabs activeId={"winners"} contestId={params.contestId} />
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/contests"}>Manage Contests</Link>
          </li>
          <li>Winners for {contest.name}</li>
        </ul>
      </div>
      <PageName title={"Contest Winners"} />
      {winners.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Email</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {winners.map((e) => (
              <tr key={e.id}>
                <TableColumn>{e.contestEntry.name}</TableColumn>
                <TableColumn>{e.contestEntry.email}</TableColumn>
                <TableColumn>
                  {e.contestEntry.subscribed ? "Yes" : "No"}
                </TableColumn>
                <TableColumn>
                  {formatDate(e.contestEntry.created_at)}
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={winners} message={"No winners found."} />
      )}
    </div>
  );
}
