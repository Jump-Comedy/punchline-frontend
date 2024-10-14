import * as React from "react";

export default function Pagination({
  metadata,
  pagination,
}: {
  metadata?: any;
  pagination?: any;
}) {
  if (!metadata || !pagination) return <></>;
  return (
    <div className={"flex w-full justify-center"}>
      <div className="join">
        <button
          className={"join-item btn btn-sm"}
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
          className="join-item btn btn-sm"
        >
          ‹
        </button>
        {metadata.total_count && (
          <div className="join-item btn btn-sm">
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
          className="join-item btn btn-sm"
        >
          ›
        </button>
        <button
          className={"join-item btn btn-sm"}
          onClick={() => {
            pagination.last(metadata.total_count);
          }}
        >
          »
        </button>
      </div>
    </div>
  );
}
