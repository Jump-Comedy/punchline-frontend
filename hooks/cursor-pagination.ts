export type PaginatedCursor = {
  before?: string;
  after?: string;
};

export type PaginatedCursorList<T> = {
  data: T[];
  metadata: PaginatedCursor;
};
