"use client";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { formatDate } from "@jumpcomedy/utils";
import EmptyListState from "@components/empty-list-state";
import { PageName } from "@components/page-name";
import * as React from "react";
import { ContestTabs } from "@components/contest-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useGetContestEntriesQuery, useGetContestQuery } from "@store/adsSlice";

export default function Page({ params }: any) {
  const { data: entries } = useGetContestEntriesQuery(params.contestId);
  const { data: contest } = useGetContestQuery(params.contestId);

  if (!entries || !contest) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Contest Entries"} />
      </BreadcrumbsWrapper>
      <ContestTabs activeId={"entries"} contestId={params.contestId} />
      <PageName title={"Contest Entries"} />
      {entries.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Email</TableColumn>
            <TableColumn heading={true}>Subscribed</TableColumn>
            <TableColumn heading={true}>Winner</TableColumn>
            <TableColumn heading={true}>Created</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {entries.map((e) => (
              <tr key={e.id}>
                <TableColumn>{e.name}</TableColumn>
                <TableColumn>{e.email}</TableColumn>
                <TableColumn>{e.subscribed ? "Yes" : "No"}</TableColumn>
                <TableColumn>
                  {e.prize ? (
                    <div className={"badge badge-success text-white"}>
                      {e.prize.name}
                    </div>
                  ) : (
                    "No"
                  )}
                </TableColumn>
                <TableColumn>{formatDate(e.inserted_at)}</TableColumn>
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
