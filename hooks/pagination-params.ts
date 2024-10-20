import { useState } from "react";
import { PaginationContext, PaginationRequest } from "@models/pagination";

export default function usePaginationContext(params?: {
  order_by?: string;
}): PaginationContext {
  const [sort_directions] = useState<"asc" | "desc">("desc");
  const [order_by] = useState<string | undefined>(params?.order_by);
  const [page_size, internalSetPageSize] = useState(50);
  const [page_number, setPageNumber] = useState(1);
  const [pagination_params, setPaginationParams] = useState<PaginationRequest>({
    first: page_size,
    order_by,
  });

  const setPageSize = (page_size: number) => {
    internalSetPageSize(page_size);
    setPaginationParams({
      order_directions: sort_directions,
      order_by,
      first: page_size,
    });
    setPageNumber(1);
  };

  const next = (end_cursor: string) => {
    setPaginationParams({
      order_directions: sort_directions,
      order_by,
      after: end_cursor,
      first: page_size,
    });
    setPageNumber((n) => n + 1);
  };
  const previous = (start_cursor: string) => {
    setPaginationParams({
      order_directions: sort_directions,
      order_by,
      before: start_cursor,
      last: page_size,
    });
    setPageNumber((n) => n - 1);
  };
  const first = () => {
    setPaginationParams({
      order_directions: sort_directions,
      order_by,
      first: page_size,
    });
    setPageNumber(1);
  };
  const last = (total_count: number) => {
    setPaginationParams({
      order_directions: sort_directions,
      order_by,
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
