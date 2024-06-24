import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import {
  GetReviewsRequest,
  useLazyGetLatestReviewsQuery,
} from "@store/adsSlice";
import { Review } from "@models/models";

export default function useLatestReviews(props: GetReviewsRequest) {
  const account = useSelector(selectAccount);
  const [getReviews] = useLazyGetLatestReviewsQuery();
  const [reviews, setReviews] = useState<Review[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getReviews({ ...props, account_id: account.id }).then((r) =>
      setReviews(r.data),
    );
  }, [account, render]);

  return {
    reviews,
    refetch: () => {
      setRender((r) => r + 1);
    },
  };
}
