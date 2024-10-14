import { useState } from "react";
import { PaginationContext, PaginationRequest } from "@models/pagination";

export default function usePaginationContext(): PaginationContext {
  const [sort_directions, setSortDirections] = useState<"asc" | "desc">("desc");
  const [page_size, internalSetPageSize] = useState(20);
  const [page_number, setPageNumber] = useState(1);
  const [pagination_params, setPaginationParams] = useState<PaginationRequest>({
    first: page_size,
  });

  const setPageSize = (page_size: number) => {
    internalSetPageSize(page_size);
    setPaginationParams({
      order_directions: sort_directions,
      first: page_size,
    });
    setPageNumber(1);
  };

  const next = (end_cursor: string) => {
    setPaginationParams({
      order_directions: sort_directions,
      after: end_cursor,
      first: page_size,
    });
    setPageNumber((n) => n + 1);
  };
  const previous = (start_cursor: string) => {
    setPaginationParams({
      order_directions: sort_directions,
      before: start_cursor,
      last: page_size,
    });
    setPageNumber((n) => n - 1);
  };
  const first = () => {
    setPaginationParams({
      order_directions: sort_directions,
      first: page_size,
    });
    setPageNumber(1);
  };
  const last = (total_count: number) => {
    setPaginationParams({
      order_directions: sort_directions,
      last: page_size,
    });
    setPageNumber(Math.ceil(total_count / page_size));
  };

  return {
    pagination_params,
    last,
    first,
    previous,
    next,
    page_number,
    page_size,
    setPageSize,
  };
}
