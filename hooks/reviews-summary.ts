import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { ReviewAnalyzerResults } from "@models/models";
import { useLazyGetReviewsSummaryQuery } from "@store/adsSlice";

export function useReviewsSummary({ product_id }: { product_id?: string }) {
  const account = useSelector(selectAccount);
  const [reviewsSummary, setReviewsSummary] = useState<ReviewAnalyzerResults>();
  const [getReviewsSummary] = useLazyGetReviewsSummaryQuery();

  useEffect(() => {
    if (!account) return;
    getReviewsSummary({
      account_id: account.id,
      product_id,
    }).then((r) => setReviewsSummary(r.data));
  }, [account]);

  return { reviewsSummary };
}
