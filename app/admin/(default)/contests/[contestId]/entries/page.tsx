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
import { useGetContestQuery } from "@store/adsSlice";
import { FaCheck, FaX } from "react-icons/fa6";
import { useState } from "react";
import useContestEntries from "@hooks/contest-entries";
import usePaginationParams from "@hooks/pagination-params";

export default function Page({ params }: any) {
  const [showWinnersOnly, setShowWinnersOnly] = useState(false);
  const {
    pagination_params,
    last,
    first,
    previous,
    next,
    page_number,
    page_size,
  } = usePaginationParams();

  const { contest_entries, metadata } = useContestEntries(
    {
      contest_id: params.contestId,
      show_winners_only: showWinnersOnly,
    },
    pagination_params,
  );

  const { data: contest } = useGetContestQuery(params.contestId);

  if (!contest_entries || !metadata || !contest) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/contests"} text={"Manage Contests"} />
        <BreadcrumbsLastItem text={"Contest Entries"} />
      </BreadcrumbsWrapper>
      <ContestTabs activeId={"entries"} contestId={params.contestId} />
      <PageName title={"Contest Entries"} />
      <div className={"flex flex-row my-2 gap-2 items-end"}>
        <input
          type={"checkbox"}
          className={"toggle toggle-success"}
          checked={showWinnersOnly}
          onClick={() => {
            setShowWinnersOnly(!showWinnersOnly);
            first();
          }}
        />
        <div>Show winners only</div>
      </div>
      {contest_entries.length !== 0 ? (
        <TableWrapper>
          <thead className="bg-gray-50">
            <TableColumn heading={true}>Name</TableColumn>
            <TableColumn heading={true}>Subscribed</TableColumn>
            <TableColumn heading={true}>Winner</TableColumn>
            <TableColumn heading={true}>Played</TableColumn>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {contest_entries.map((e) => (
              <tr key={e.id}>
                <TableColumn>
                  {e.name}
                  <div className={"text-xs text-gray-500"}>{e.email}</div>
                </TableColumn>
                <TableColumn>
                  {e.subscribed ? (
                    <FaCheck className={"text-green-600"} />
                  ) : (
                    <FaX className={"text-red-600"} />
                  )}
                </TableColumn>
                <TableColumn>
                  {e.prize ? (
                    <div className={"badge badge-success text-white"}>
                      {e.prize.name}
                    </div>
                  ) : (
                    <FaX className={"text-red-600"} />
                  )}
                </TableColumn>
                <TableColumn>
                  {formatDate(e.inserted_at, {
                    hide_year_if_current: true,
                  })}
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      ) : (
        <EmptyListState list={contest_entries} message={"No entries found."} />
      )}
      {contest_entries.length !== 0 && (
        <div className={"flex w-full justify-center"}>
          <div className="join">
            <button
              className={"join-item btn btn-sm"}
              onClick={() => {
                first();
              }}
            >
              «
            </button>
            <button
              onClick={() => {
                previous(metadata.start_cursor);
              }}
              className="join-item btn btn-sm"
            >
              ‹
            </button>
            {metadata.total_count && (
              <div className="join-item btn btn-sm">
                {page_number * page_size - page_size + 1}-
                {Math.min(page_number * page_size, metadata.total_count)} of{" "}
                {metadata.total_count} results
              </div>
            )}
            <button
              onClick={() => {
                next(metadata.end_cursor);
              }}
              className="join-item btn btn-sm"
            >
              ›
            </button>
            <button
              className={"join-item btn btn-sm"}
              onClick={() => {
                last(metadata.total_count);
              }}
            >
              »
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
