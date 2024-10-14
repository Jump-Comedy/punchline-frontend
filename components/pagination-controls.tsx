import * as React from "react";
import { PaginationContext, PaginationResponse } from "@models/pagination";

export default function PaginationControls({
  metadata,
  pagination,
}: {
  metadata?: PaginationResponse;
  pagination?: PaginationContext;
}) {
  if (!metadata || !pagination) return <></>;
  return (
    <div
      className={
        "mt-2 pb-20 flex flex-col md:flex-row gap-2 items-center w-full justify-center"
      }
    >
      <div>
        <select
          value={pagination.page_size}
          className="w-fit select select-bordered select-md max-w-md"
          onChange={(e) => pagination.setPageSize(Number(e.target.value))}
        >
          <option value={10}>Show 10 per page</option>
          <option value={20}>Show 20 per page</option>
          <option value={50}>Show 50 per page</option>
          <option value={100}>Show 100 per page</option>
        </select>
      </div>
      <div>
        <div className="join">
          <button
            className={"join-item btn btn-md"}
            onClick={() => {
              pagination.first();
            }}
          >
            «
          </button>
          <button
            onClick={() => {
              pagination.previous(metadata.start_cursor);
            }}
            className="join-item btn btn-md"
          >
            ‹
          </button>
          {metadata.total_count && (
            <div className="join-item btn btn-md">
              {pagination.page_number * pagination.page_size -
                pagination.page_size +
                1}
              -
              {Math.min(
                pagination.page_number * pagination.page_size,
                metadata.total_count,
              )}{" "}
              of {metadata.total_count} results
            </div>
          )}
          <button
            onClick={() => {
              pagination.next(metadata.end_cursor);
            }}
            className="join-item btn btn-md"
          >
            ›
          </button>
          <button
            className={"join-item btn btn-md"}
            onClick={() => {
              pagination.last(metadata.total_count);
            }}
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
}
