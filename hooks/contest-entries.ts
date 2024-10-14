import { useLazyGetContestEntriesQuery } from "@store/adsSlice";
import { useEffect, useState } from "react";
import { ContestEntry } from "@models/models";
import { PaginationRequest, PaginationResponse } from "@models/pagination";

export default function useContestEntries(
  {
    contest_id,
    show_winners_only,
  }: { contest_id: number; show_winners_only: boolean },
  pagination_params?: PaginationRequest,
) {
  const [getContestEntries] = useLazyGetContestEntriesQuery();
  const [contest_entries, setContestEntries] = useState<ContestEntry[]>();
  const [metadata, setMetadata] = useState<PaginationResponse>();
  useEffect(() => {
    getContestEntries({
      contest_id,
      show_winners_only,
      ...pagination_params,
    }).then((r) => {
      setContestEntries(r.data?.data);
      setMetadata(r.data?.metadata);
    });
  }, [contest_id, show_winners_only, pagination_params]);

  return { contest_entries, metadata };
}
