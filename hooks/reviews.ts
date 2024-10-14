import { PaginationRequest, PaginationResponse } from "@models/pagination";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useLazyFilterReviewsQuery } from "@store/adsSlice";
import { useEffect, useState } from "react";
import { Review } from "@models/models";

export type ReviewsFilterParams = {
  account_id?: string;
  rating?: number;
  with_notes_only?: string;
  product_id?: string;
  featured_review_only?: string;
};
export default function useReviews(
  search_params: ReviewsFilterParams,
  pagination_params: PaginationRequest,
) {
  const account = useSelector(selectAccount);
  const [filterReviews] = useLazyFilterReviewsQuery();
  const [metadata, setMetadata] = useState<PaginationResponse>();
  const [render, setRender] = useState(1);
  const [reviews, setReviews] = useState<Review[]>();

  useEffect(() => {
    if (!account) return;
    filterReviews({
      ...search_params,
      ...pagination_params,
      account_id: account.id,
    }).then((r) => {
      setReviews(r.data?.data);
      setMetadata(r.data?.metadata);
    });
  }, [account, pagination_params, search_params, render]);

  return { reviews, metadata, refetch: () => setRender((r) => r + 1) };
}
