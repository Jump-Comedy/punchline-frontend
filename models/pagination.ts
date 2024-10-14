export type PaginationResponse = {
  start_cursor: string;
  end_cursor: string;
  total_count: number;
};

export type PaginationRequest = {
  paginate?: boolean;
  order_directions?: string;
  order_by?: string;
  before?: string;
  after?: string;
  first?: number;
  last?: number;
};

export type PaginationContext = {
  page_size: number;
  setPageSize: (page_size: number) => void;
  first: () => void;
  next: (cursor: string) => void;
  last: (total_count: number) => void;
  previous: (cursor: string) => void;
  page_number: number;
  pagination_params: PaginationRequest;
};
