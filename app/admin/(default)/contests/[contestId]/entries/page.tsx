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
import { PaginationParams } from "@utils/get-pagination-params";

export default function Page({ params }: any) {
  const [showWinnersOnly, setShowWinnersOnly] = useState(false);
  const [sort_directions, setSortDirections] = useState<"asc" | "desc">("desc");
  const [page_size, setPageSize] = useState(20);
  const [page_number, setPageNumber] = useState(1);
  const [paginationParams, setPaginationParams] = useState<PaginationParams>({
    first: page_size,
  });

  const { contest_entries, metadata } = useContestEntries(
    {
      contest_id: params.contestId,
      show_winners_only: showWinnersOnly,
    },
    paginationParams,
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
            setPaginationParams({
              order_directions: sort_directions,
              first: page_size,
            });
            setPageNumber(1);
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
                setPaginationParams({
                  order_directions: sort_directions,
                  first: page_size,
                });
                setPageNumber(1);
              }}
            >
              «
            </button>
            <button
              onClick={() => {
                setPaginationParams({
                  order_directions: sort_directions,
                  before: metadata.start_cursor,
                  last: page_size,
                });
                setPageNumber((n) => n - 1);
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
                setPaginationParams({
                  order_directions: sort_directions,
                  after: metadata.end_cursor,
                  first: page_size,
                });
                setPageNumber((n) => n + 1);
              }}
              className="join-item btn btn-sm"
            >
              ›
            </button>
            <button
              className={"join-item btn btn-sm"}
              onClick={() => {
                setPaginationParams({
                  order_directions: sort_directions,
                  last: page_size,
                });
                setPageNumber(Math.ceil(metadata.total_count / page_size));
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
