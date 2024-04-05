"use client";
import {
  useGetContestEntriesQuery,
  useGetContestQuery,
} from "../../../../../../store/apiSlice";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import { formatDate } from "../../../../../../utils/date";
import EmptyListState from "../../../../../../components/empty-list-state";
import { PageName } from "../../../../../../components/page-name";
import Link from "next/link";
import * as React from "react";
import { ContestTabs } from "../../../../../../components/contest-tabs";

export default function Page({ params }: any) {
  const { data: entries } = useGetContestEntriesQuery(params.contestId);
  const { data: contest } = useGetContestQuery(params.contestId);

  if (!entries || !contest) return <div>Loading...</div>;
  return (
    <div>
      <ContestTabs activeId={"entries"} contestId={params.contestId} />
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/contests"}>Manage Contests</Link>
          </li>
          <li>Entries for {contest.name}</li>
        </ul>
      </div>
      <PageName title={"Contest Entries"} />
      {entries.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Email</TableColumn>
            <TableColumn heading={true}>Subscribed</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {entries.map((e) => (
              <tr key={e.id}>
                <TableColumn>{e.name}</TableColumn>
                <TableColumn>{e.email}</TableColumn>
                <TableColumn>{e.subscribed ? "Yes" : "No"}</TableColumn>
                <TableColumn>{formatDate(e.created_at)}</TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={entries} message={"No entries found."} />
      )}
    </div>
  );
}
